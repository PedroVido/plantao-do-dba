---
title: "FK sem índice no Oracle: o lock invisível que trava sua aplicação"
date: 2026-12-11
tech: Oracle
topic: SQL e modelagem, Arquitetura interna, Performance
summary: "Foreign key sem índice na coluna filha pode gerar o evento enq: TM - contention e enfileirar todas as DMLs da tabela. Veja como reproduzir o problema, medir o ganho com o índice e encontrar FKs sem índice no banco."
---

Olá, pessoal. Hoje vou falar sobre um assunto que parece trivial, mas que muita gente trava: **enq: TM - contention**.

Você algum vez já deve ter recebido uma ligação ou um chamado de alguém dizendo que a aplicação está lenta, que o comando não retorna e por aí vai. Quando você vai olhar, se depara com esse evento de espera na sessão do usuário. O evento TM - contention pode acontecer por dois motivos.

## Por que acontece

1. **Lock de tabela na filha.** Quando um registro da tabela pai é apagado, ou a PK dela é alterada, o Oracle precisa garantir que nenhum filho aponte para ele. Sem índice na coluna da FK, ele pede um lock TM em modo Share (4) na tabela filha inteira.
   - Se outra sessão tem DML pendente na filha (lock SX, modo 3), o DELETE no pai espera.
   - Enquanto ele espera, novas DMLs na filha entram na fila atrás dele. Uma operação pequena para a aplicação inteira.
2. **Full scan na filha.** Cada DELETE no pai, e cada validação de ON DELETE CASCADE, varre a tabela filha inteira. Com milhões de linhas, um DELETE em lote vira horas de I/O.

> OBS: A partir do 11g o lock é obtido e liberado logo depois da verificação, mas ainda precisa ser obtido. Por isso o problema continua nas versões atuais, inclusive 19c e 23ai.

## Montando o cenário

Para demonstrar essa situação e a falta que um index na FK faz, vou criar as tabelas "PEDIDO" e "ITEM_PEDIDO":

```sql
CREATE TABLE pedido (
  id      NUMBER PRIMARY KEY,
  cliente VARCHAR2(50)
);

CREATE TABLE item_pedido (
  id        NUMBER PRIMARY KEY,
  pedido_id NUMBER NOT NULL,
  produto   VARCHAR2(50),
  CONSTRAINT fk_item_pedido FOREIGN KEY (pedido_id) REFERENCES pedido (id)
);

INSERT INTO pedido
SELECT LEVEL, 'Cliente ' || LEVEL FROM dual CONNECT BY LEVEL <= 1000;

INSERT INTO item_pedido
SELECT LEVEL, MOD(LEVEL, 1000) + 1, 'Produto ' || LEVEL
FROM dual CONNECT BY LEVEL <= 100000;

COMMIT;

EXEC DBMS_STATS.GATHER_SCHEMA_STATS('SEU_USER');
```

Agora vou criar um pedido sem item na tabela `pedido`:

```sql
INSERT INTO pedido VALUES (1001, 'Sem itens');
COMMIT;
```

![Inserção do pedido 1001 sem itens](assets/posts/fk-sem-indice-no-oracle-o-lock-invisivel-que-trava-sua-aplicacao-01.png)

> OBS: O pedido 1001 não tem itens. O Oracle só não tem como provar isso sem varrer e travar a tabela filha (Full table Scan).

## Reproduzindo o bloqueio

Vou abrir 3 sessões: a primeira simula um insert na `item_pedido` sem commit, a segunda faz um delete no `pedido` e a terceira faz um novo insert na `item_pedido`, que vai ficar em espera por causa do delete.

1. **Sessão 1:** `INSERT INTO item_pedido VALUES (100001, 5, 'Teclado');` (sem COMMIT). Executa e mantém lock SX em `item_pedido`.
2. **Sessão 2:** `DELETE FROM pedido WHERE id = 1001;`. Fica esperando, pois pede lock S em `item_pedido`.
3. **Sessão 3:** `INSERT INTO item_pedido VALUES (100002, 7, 'Mouse');`. Também fica esperando, na fila atrás da sessão 2.

**Sessão 1:**

![Sessão 1: insert sem commit na item_pedido](assets/posts/fk-sem-indice-no-oracle-o-lock-invisivel-que-trava-sua-aplicacao-02.png)

**Sessão 2:**

![Sessão 2: delete no pedido, em espera](assets/posts/fk-sem-indice-no-oracle-o-lock-invisivel-que-trava-sua-aplicacao-03.png)

**Sessão 3:**

![Sessão 3: insert na item_pedido, em espera](assets/posts/fk-sem-indice-no-oracle-o-lock-invisivel-que-trava-sua-aplicacao-04.png)

Agora, abrindo uma nova sessão, conseguimos validar toda a cadeia de locks:

```sql
SELECT s.sid, s.event, s.blocking_session, s.seconds_in_wait,
       l.type, l.lmode, l.request, o.object_name
FROM   v$session s
JOIN   v$lock l       ON l.sid = s.sid AND l.type = 'TM'
JOIN   dba_objects o  ON o.object_id = l.id1
WHERE  s.event LIKE 'enq: TM%';
```

O resultado esperado é a sessão 2 (Delete, SID 292) com `request = 4` sendo bloqueada pelo insert sem commit (Sessão 1, SID 280), e a sessão 3 (segundo insert, SID 39) com `request = 3`, ambas em `ITEM_PEDIDO`.

![Cadeia de locks na v$lock](assets/posts/fk-sem-indice-no-oracle-o-lock-invisivel-que-trava-sua-aplicacao-05.png)

Nesse ponto identificamos a cadeia de locks, onde a FK sem index, que parecia um descuido simples do Dev, trava e enfileira todas as demais operações que vierem até que o commit ou rollback seja disparado na sessão aberta. Agora imagine esse cenário em um ambiente produtivo, em tabelas grandes, onde um script de insert em lote está sendo executado sem commits.

## Criando o index e repetindo o teste

```sql
CREATE INDEX ix_item_pedido_pedido_id
ON item_pedido (pedido_id) ONLINE;
```

![Criação do índice na FK](assets/posts/fk-sem-indice-no-oracle-o-lock-invisivel-que-trava-sua-aplicacao-06.png)

**Sessão 1:**

![Sessão 1: insert sem commit, com o índice criado](assets/posts/fk-sem-indice-no-oracle-o-lock-invisivel-que-trava-sua-aplicacao-07.png)

> OBS: Sem commit.

**Sessão 2:**

![Sessão 2: delete executado sem espera](assets/posts/fk-sem-indice-no-oracle-o-lock-invisivel-que-trava-sua-aplicacao-08.png)

> OBS: O `set timing on` mostra o tempo real que o comando demorou e prova que não houve espera.

**Sessão 3:**

![Sessão 3: insert executado sem espera](assets/posts/fk-sem-indice-no-oracle-o-lock-invisivel-que-trava-sua-aplicacao-09.png)

> OBS: O `set timing on` mostra o tempo real que o comando demorou e prova que não houve espera.

Com o index também podemos ver claramente a diminuição brusca no **Consistent Gets** do DELETE no pai.

**Sem index** (389 consistent gets):

![Estatísticas do delete sem índice na FK: 389 consistent gets](assets/posts/fk-sem-indice-no-oracle-o-lock-invisivel-que-trava-sua-aplicacao-10.png)

**Com index** (2 consistent gets):

![Estatísticas do delete com índice na FK: 2 consistent gets](assets/posts/fk-sem-indice-no-oracle-o-lock-invisivel-que-trava-sua-aplicacao-11.png)

## A ordem das colunas no index

> IMPORTANTE: A ordem dos campos no index importa. Ao criar índices no Oracle Database, a ordem das colunas no índice pode afetar bastante o desempenho das consultas.

A prática recomendada em geral é organizar as colunas do índice colocando primeiro a coluna com menos valores distintos e por último a coluna com mais valores distintos. Essa abordagem maximiza a utilidade do índice e aumenta os ganhos potenciais com a compressão do índice.

No entanto, se as colunas forem usadas em consultas diferentes, pode ser necessário ajustar a ordem das colunas para garantir que o índice seja usado em quantas consultas for possível.

**Exemplo:**

```sql
CREATE INDEX ix_item_pedido ON item_pedido (pedido_id, produto) ONLINE;   -- OK
CREATE INDEX ix_item_pedido ON item_pedido (pedido_id) ONLINE;            -- OK
CREATE INDEX ix_item_pedido ON item_pedido (produto, pedido_id) ONLINE;   -- Não resolve o nosso problema
```

Aqui ficou clara a diferença que o index na FK faz no momento de concorrência, onde podemos ter um bloqueio geral na tabela, que muitas vezes passa despercebido no momento do desenvolvimento e na manutenção e evolução do ambiente.

## Encontrando FKs sem index

Com o script abaixo podemos fazer um levantamento para identificar FKs sem index. Para o teste, vou dropar o index e executar o script, o qual vai nos mostrar a tabela `ITEM_PEDIDO` e o campo `PEDIDO_ID` como candidatos a receber um index:

```sql
DROP INDEX ix_item_pedido_pedido_id;
```

![Remoção do índice da FK](assets/posts/fk-sem-indice-no-oracle-o-lock-invisivel-que-trava-sua-aplicacao-12.png)

```sql
WITH fk AS (
  SELECT c.owner, c.table_name, c.constraint_name,
         cc.column_name, cc.position,
         COUNT(*) OVER (PARTITION BY c.owner, c.constraint_name) AS ncols
  FROM   dba_constraints c
  JOIN   dba_cons_columns cc
         ON cc.owner = c.owner AND cc.constraint_name = c.constraint_name
  WHERE  c.constraint_type = 'R'
  AND    c.owner = UPPER('&schema')
)
SELECT f.owner, f.table_name, f.constraint_name,
       LISTAGG(f.column_name, ', ') WITHIN GROUP (ORDER BY f.position) AS colunas_fk
FROM   fk f
WHERE  NOT EXISTS (
  SELECT 1
  FROM   dba_ind_columns ic
  JOIN   dba_cons_columns fc
         ON fc.owner = f.owner
         AND fc.constraint_name = f.constraint_name
         AND fc.column_name = ic.column_name
  WHERE  ic.table_owner = f.owner
  AND    ic.table_name = f.table_name
  AND    ic.column_position <= f.ncols
  GROUP  BY ic.index_owner, ic.index_name
  HAVING COUNT(*) = f.ncols
)
GROUP  BY f.owner, f.table_name, f.constraint_name
ORDER  BY f.table_name;
```

![Resultado: FK_ITEM_PEDIDO em ITEM_PEDIDO, coluna PEDIDO_ID, sem índice](assets/posts/fk-sem-indice-no-oracle-o-lock-invisivel-que-trava-sua-aplicacao-13.png)

### Pontos de atenção

- A lista gerada pela consulta acima não é necessariamente para criar todos os indexes para as FKs. Ela é um meio para identificar as possíveis FKs que precisam de um index, e deve ser analisada com cautela, com o auxílio do AWR ou da view `DBA_HIST_ACTIVE_SESS_HISTORY`.
- O próximo passo é cruzar o resultado da query com as queries que aparecerem no AWR com o evento **TM - contention** e validar se faz sentido criar esses indexes.
- Também é importante analisar o tamanho da tabela e a versão do banco, para fazer uso da opção `ONLINE` e evitar contenções durante a criação.

## E quando não indexar uma FK?

Índice tem custo em INSERT, espaço e manutenção, então nem toda FK precisa de um. Avalie os seguintes pontos antes de seguir criando:

- **Indexe** quando o pai sofre DELETE ou UPDATE de PK, quando há ON DELETE CASCADE, ou quando as tabelas são unidas (joins) por essa coluna em consultas frequentes.
- **Pode dispensar** quando o pai é uma tabela de domínio que nunca tem linhas apagadas nem PK alterada (UF, status, tipo de documento e etc.) e a coluna não é usada para filtrar a filha.

## Conclusão

Neste post vimos:

- Como gerenciar (create/drop) foreign keys e seus índices
- Como resolver locks do tipo enq: TM - contention
- Como identificar objetos com FKs sem index
- Como simular cenários de contenção com inserts sem commit
- O efeito de deletar e inserir dados em tabelas filhas sem index na FK

## Referências

- [Indexes on foreign keys - Ask TOM](https://asktom.oracle.com/ords/f?p=100:11:::::P11_QUESTION_ID:292016138754)
- [V$LOCK](https://docs.oracle.com/en/database/oracle/oracle-database/19/refrn/V-LOCK.html)

Por hoje é isso, pessoal. Espero que esse conteúdo ajude de alguma forma. Caso tenham alguma dúvida, podem me mandar um e-mail com o título da postagem, assim como sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!
