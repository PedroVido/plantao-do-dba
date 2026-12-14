---
title: "Lock de linha no Oracle: enq: TX - row lock contention e como achar quem bloqueia"
date: 2026-12-14
tech: Oracle
topic: Arquitetura interna, Performance
summary: "Como uma transação esquecida aberta trava outras sessões no evento enq: TX - row lock contention, como identificar em menos de um minuto quem bloqueia e o que fazer para resolver e prevenir."
---

Olá, pessoal! Neste post vou mostrar como uma transação esquecida aberta trava outras sessões no evento **enq: TX - row lock contention**. Vou mostrar também como identificar, em menos de um minuto, quem bloqueia e qual SQL está esperando.

Quem trabalha com banco já pegou esse cenário, que é muito comum em ambientes Oracle, e saber identificar e apontar a causa raiz do lock é essencial para a resolução e a continuidade do negócio.

**Vamos ao sintoma:** a tela do sistema congela num UPDATE simples, e o banco não mostra CPU nem I/O alto. Ou então você recebe um chamado referente à performance do ambiente, onde um job não finaliza. A sessão não está trabalhando, está esperando outra sessão liberar uma linha.

## Como o lock de linha funciona

1. **Como o lock de linha funciona:** todo DML trava as linhas que altera até o COMMIT ou ROLLBACK. A trava fica gravada no próprio bloco de dados, não numa lista em memória, por isso o Oracle trava milhões de linhas sem custo extra. Quem quer a mesma linha espera no lock TX da transação dona dela, em modo 6 (exclusivo).

2. **Leitura nunca bloqueia:** um SELECT comum lê a versão anterior pelo UNDO e não espera. Esse ponto desfaz uma confusão comum de quem vem de outros bancos.

3. **A causa real é a transação longa, não o lock.** Os culpados típicos são:
   - Um usuário que fez UPDATE no SQL Developer e foi almoçar sem COMMIT;
   - Uma aplicação que abre a transação, chama um serviço externo lento e só depois faz COMMIT;
   - Um job em lote que atualiza a tabela inteira numa única transação, sem COMMITs intermediários.

## Montando o laboratório

Agora vamos para o nosso LAB, onde vou demonstrar o **enq: TX - row lock contention** na prática.

Criando a tabela e inserindo 100 registros:

```sql
CREATE TABLE conta (
  id      NUMBER PRIMARY KEY,
  titular VARCHAR2(50),
  saldo   NUMBER(12,2)
);

INSERT INTO conta
SELECT LEVEL, 'Titular ' || LEVEL, 1000
FROM dual CONNECT BY LEVEL <= 100;

COMMIT;
```

![Criação da tabela conta e inserção de 100 registros](assets/posts/lock-de-linha-no-oracle-enq-tx-row-lock-contention-como-achar-quem-bloqueia-01.png)

## Reproduzindo a cadeia de bloqueios

Vou usar 4 sessões, seguindo esta ordem:

1. **Sessão 1:** `UPDATE conta SET saldo = saldo - 100 WHERE id = 1;` (sem COMMIT). Executa e trava a linha 1.
2. **Sessão 2:** `UPDATE conta SET saldo = saldo + 50 WHERE id = 2;`. Executa e trava a linha 2.
3. **Sessão 2:** `UPDATE conta SET saldo = saldo + 50 WHERE id = 1;`. Espera pela sessão 1.
4. **Sessão 3:** `UPDATE conta SET saldo = 0 WHERE id = 2;`. Espera pela sessão 2.
5. **Sessão 4:** `SELECT saldo FROM conta WHERE id = 1;`. Retorna na hora, com o saldo antigo (1000).

**Sessão 1:**

![Sessão 1: update na linha 1 sem commit](assets/posts/lock-de-linha-no-oracle-enq-tx-row-lock-contention-como-achar-quem-bloqueia-02.png)

**Sessão 2:**

![Sessão 2: update na linha 2 e depois na linha 1, em espera](assets/posts/lock-de-linha-no-oracle-enq-tx-row-lock-contention-como-achar-quem-bloqueia-03.png)

**Sessão 3:**

![Sessão 3: update na linha 2, em espera](assets/posts/lock-de-linha-no-oracle-enq-tx-row-lock-contention-como-achar-quem-bloqueia-04.png)

**Sessão 4:**

![Sessão 4: select retorna o saldo antigo na hora](assets/posts/lock-de-linha-no-oracle-enq-tx-row-lock-contention-como-achar-quem-bloqueia-05.png)

## Diagnosticando o problema

**Quem espera e quem é o culpado final?** A coluna `final_blocking_session` (11gR2 em diante) pula a cadeia e aponta direto para a sessão 1:

```sql
SELECT s.sid, s.serial#, s.username, s.module,
       ROUND(s.wait_time_micro / 1e6) AS segundos_esperando,
       s.blocking_session, s.final_blocking_session, s.sql_id
FROM   v$session s
WHERE  s.event = 'enq: TX - row lock contention';
```

![Sessões em espera e a final_blocking_session apontando para a sessão 60](assets/posts/lock-de-linha-no-oracle-enq-tx-row-lock-contention-como-achar-quem-bloqueia-06.png)

**O que o culpado está fazendo?** Normalmente nada: está INACTIVE há minutos, com uma transação aberta.

```sql
SELECT s.sid, s.serial#, s.username, s.machine, s.program,
       s.status, s.last_call_et AS segundos_ocioso,
       s.prev_sql_id, t.start_time AS inicio_transacao
FROM   v$session s
JOIN   v$transaction t ON t.addr = s.taddr
WHERE  s.sid IN (SELECT final_blocking_session
                 FROM   v$session
                 WHERE  event = 'enq: TX - row lock contention');
```

![Sessão bloqueadora inativa, com a transação aberta e o último SQL executado](assets/posts/lock-de-linha-no-oracle-enq-tx-row-lock-contention-como-achar-quem-bloqueia-07.png)

Para ver o texto do último SQL da sessão, use o `prev_sql_id`:

```sql
SELECT sql_fulltext FROM v$sql WHERE sql_id = '&prev_sql_id';
```

> OBS: O campo `prev_sql_id` é o último SQL executado pela sessão, não necessariamente o UPDATE que travou a linha. O dado confiável é o horário de início da transação, que mostra há quanto tempo ela está aberta.

## Resolvendo o problema

Agora que identificamos o problema e o causador dele, temos duas abordagens: apagar o incêndio e evitar o próximo.

Primeiro tente falar com o dono da sessão (as colunas `machine`, `program` e `module` ajudam a achá-lo). Um COMMIT ou ROLLBACK dele resolve sem perda. Se não der, encerre a sessão culpada:

**Ambientes single instance:**

```sql
ALTER SYSTEM KILL SESSION '&sid,&serial' IMMEDIATE;
```

**Ambientes RAC:**

```sql
ALTER SYSTEM KILL SESSION '&sid,&serial,@&inst_id' IMMEDIATE;
```

> OBS: O KILL desfaz a transação inteira. Se ela alterou milhões de linhas, o ROLLBACK pode demorar tanto quanto o trabalho original, e as linhas continuam travadas até ele terminar.

> IMPORTANTE: Mate apenas a `final_blocking_session`. Matar a sessão 2 do exemplo não resolve nada, porque a sessão 1 continua segurando a linha.

## Como prevenir

- **Transações curtas.** COMMIT antes de chamar serviço externo ou esperar interação do usuário, nunca no meio dela.
- **Lote em blocos.** Jobs de carga fazem COMMIT a cada N mil linhas, em vez de uma transação única.
- **Espera com limite na aplicação.** `SELECT ... FOR UPDATE WAIT 5` ou `NOWAIT` devolve erro em vez de travar a tela indefinidamente.
- **Encerrar a sessão ociosa que bloqueia.** O parâmetro `MAX_IDLE_BLOCKER_TIME` encerra sessões ociosas que estão bloqueando outras.

## Conclusão

Identificar a sessão certa que está gerando a cadeia de bloqueio faz toda a diferença em ambientes reais, onde um lock pode gerar um impacto gigantesco para a empresa. Por isso, identificar o bloqueio de maneira rápida e objetiva, respondendo por que o lock está acontecendo e como prevenir, mostra senioridade e, consequentemente, segurança na atuação.

Neste post vimos:

- O que é o evento enq: TX - row lock contention
- Como identificar cadeias de locks de linha
- Como prevenir o evento row lock contention
- Como executar o kill de uma sessão

## Referências

- [Row lock contention - Ask TOM](https://asktom.oracle.com/ords/asktom.search?tag=row-lock-contention)

Por hoje é isso, pessoal. Espero que esse conteúdo ajude de alguma forma. Caso tenham alguma dúvida, podem me mandar um e-mail com o título da postagem, assim como sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!
