---
title: "Perdi um controlfile e o banco não monta: a recuperação de 2 minutos"
date: 2026-12-20
tech: Oracle
topic: Backup, Arquitetura interna
summary: "Uma cópia do controlfile sumiu e o banco para no NOMOUNT com ORA-00205. Com o controlfile multiplexado, a recuperação é copiar um arquivo: sem RMAN, sem restore e sem perda de dados."
---

Olá, pessoal! Neste post simulo a perda de uma das cópias do controlfile e mostro que, com a multiplexação, a recuperação é uma cópia de arquivo: sem RMAN, sem restore e sem perda de dados.

> Multiplexar o controlfile transforma um incidente grave numa troca de arquivo.

## Passo 1: o controlfile e a multiplexação

O controlfile é um arquivo binário pequeno que guarda a estrutura física do banco: nome e DBID, caminho de cada datafile e redo log, SCN de checkpoint e histórico de backups do RMAN. A instância lê o controlfile no estágio MOUNT, no caminho indicado pelo parâmetro `CONTROL_FILES` do SPFILE.

- **Multiplexar** é manter duas ou mais cópias idênticas, listadas no `CONTROL_FILES`. O Oracle grava em todas ao mesmo tempo.
- **A pegadinha:** a multiplexação protege contra a perda, mas o Oracle exige todas as cópias listadas. Se uma some, o banco não monta, mesmo com as outras perfeitas.
- **Com o banco aberto,** a perda de uma cópia derruba a instância na próxima gravação no controlfile.

![Esquema do controlfile multiplexado e do que acontece quando uma cópia é perdida](assets/posts/perdi-um-controlfile-e-o-banco-nao-monta-a-recuperacao-de-2-minutos-01.png)

## Passo 2: preparar o laboratório

Confirme quantas cópias existem e onde estão. Bancos criados pelo DBCA costumam vir com duas: uma em `oradata` e outra na FRA.

```sql
SELECT name, status FROM v$controlfile;

SHOW PARAMETER control_files
```

![Consulta ao v$controlfile e ao parâmetro control_files, com duas cópias](assets/posts/perdi-um-controlfile-e-o-banco-nao-monta-a-recuperacao-de-2-minutos-02.png)

**Se houver só uma cópia**, multiplexe antes de seguir. No SQL*Plus:

```sql
ALTER SYSTEM SET control_files =
  '/u02/oradata/ORCL/control01.ctl',
  '/u01/app/oracle/recovery_area/ORCL/control02.ctl'
  SCOPE = SPFILE;

SHUTDOWN IMMEDIATE
```

Com o banco parado, no shell, crie a segunda cópia e suba o banco:

```
cp /u02/oradata/ORCL/control01.ctl /u01/app/oracle/recovery_area/ORCL/
mv /u01/app/oracle/recovery_area/ORCL/control01.ctl /u01/app/oracle/recovery_area/ORCL/control02.ctl
```

```sql
STARTUP
```

> OBS: confirme que o autobackup do controlfile está ligado (`SHOW ALL` no RMAN) e rode `BACKUP CURRENT CONTROLFILE;`.

![SHOW ALL no RMAN com o CONTROLFILE AUTOBACKUP em ON](assets/posts/perdi-um-controlfile-e-o-banco-nao-monta-a-recuperacao-de-2-minutos-03.png)

![BACKUP CURRENT CONTROLFILE concluído, com o autobackup do controlfile e do SPFILE](assets/posts/perdi-um-controlfile-e-o-banco-nao-monta-a-recuperacao-de-2-minutos-04.png)

## Passo 3: simular a perda de uma cópia

Derrube o banco, renomeie a segunda cópia e tente subir. A instância inicia, mas para no NOMOUNT.

```sql
SQL> SHUTDOWN IMMEDIATE
```

```
mv /u01/app/oracle/recovery_area/ORCL/control02.ctl \
   /u01/app/oracle/recovery_area/ORCL/control02.ctl.old
```

```sql
SQL> STARTUP
ORACLE instance started.
...
ORA-00205: error in identifying control file, check alert log for more info
```

![Startup falhando com ORA-00205 depois de renomear a cópia control02.ctl](assets/posts/perdi-um-controlfile-e-o-banco-nao-monta-a-recuperacao-de-2-minutos-05.png)

O ORA-00205 não diz qual arquivo falta, mas o alert log tem essa resposta. Para saber onde ele está, consulte o diretório de trace:

```sql
SELECT name, value FROM v$diag_info WHERE name LIKE '%Trace%';
```

O valor de "Diag Trace" indica onde fica o alert log:

![Consulta ao v$diag_info mostrando o diretório Diag Trace](assets/posts/perdi-um-controlfile-e-o-banco-nao-monta-a-recuperacao-de-2-minutos-06.png)

Olhando as últimas linhas do alert, identificamos que o problema está no `control02.ctl`:

![Alert log com ORA-00210 e ORA-00202 apontando para o control02.ctl](assets/posts/perdi-um-controlfile-e-o-banco-nao-monta-a-recuperacao-de-2-minutos-07.png)

Nesse ponto o banco está apenas iniciado (STARTED). Muita gente pensa que ele está acessível porque a instância aparece no retorno do `ps -ef | grep pmon`, mas isso não quer dizer que o banco esteja pronto para receber conexões e transações.

![Processo ora_pmon_orcl ativo no ps -ef](assets/posts/perdi-um-controlfile-e-o-banco-nao-monta-a-recuperacao-de-2-minutos-08.png)

Podemos confirmar isso pelo listener, que retorna a nossa instância com status `BLOCKED`:

![lsnrctl status mostrando a instância orcl com status BLOCKED](assets/posts/perdi-um-controlfile-e-o-banco-nao-monta-a-recuperacao-de-2-minutos-09.png)

Na `v$instance` o status é `STARTED`. Já uma consulta simples ao `open_mode` na `v$database` falha com ORA-01507, porque o banco ainda não está montado:

![v$instance com STARTED e erro ORA-01507 ao consultar v$database](assets/posts/perdi-um-controlfile-e-o-banco-nao-monta-a-recuperacao-de-2-minutos-10.png)

## Passo 4: recuperar o banco

Para resolver temos duas opções. A primeira é a correta quando o local da cópia perdida ainda está saudável. A segunda serve quando o disco daquela cópia morreu.

### Opção A: copiar a cópia boa (recomendada)

Com a instância parada, as cópias são idênticas, então basta duplicar a que sobrou.

```sql
SQL> SHUTDOWN ABORT
```

```
cp /u02/oradata/ORCL/control01.ctl \
   /u01/app/oracle/recovery_area/ORCL/control02.ctl
```

```sql
SQL> STARTUP
```

O `SHUTDOWN ABORT` aqui é seguro: a instância está em NOMOUNT, sem nenhum arquivo do banco aberto.

> OBS: a cópia só pode ser feita com a instância parada.

### Opção B: tirar a cópia perdida do CONTROL_FILES

Use quando o local não existe mais. O banco volta com uma cópia só, então é uma solução temporária.

```sql
ALTER SYSTEM SET control_files =
  '/u02/oradata/ORCL/control01.ctl'
  SCOPE = SPFILE;

SHUTDOWN ABORT

STARTUP
```

O `ALTER SYSTEM` funciona em NOMOUNT porque altera só o SPFILE. Depois que o disco for substituído, refaça a multiplexação com o procedimento do Passo 2.

Aqui vou demonstrar a opção A:

![Shutdown abort, cópia do control01.ctl para control02.ctl e startup com o banco aberto em READ WRITE](assets/posts/perdi-um-controlfile-e-o-banco-nao-monta-a-recuperacao-de-2-minutos-11.png)

## Passo 5: validar os controlfiles

```sql
SELECT name, status FROM v$controlfile;

SHOW PARAMETER control_files
```

![As duas cópias do controlfile novamente presentes e listadas no parâmetro control_files](assets/posts/perdi-um-controlfile-e-o-banco-nao-monta-a-recuperacao-de-2-minutos-12.png)

## Passo 6: prevenção

1. Manter pelo menos duas cópias do controlfile, em discos ou pontos de montagem físicos diferentes. Duas cópias no mesmo disco protegem contra um `rm` errado, mas não contra falha de hardware.
2. Manter `CONFIGURE CONTROLFILE AUTOBACKUP ON`. Se todas as cópias sumirem, é o autobackup que salva, e esse é o tema do próximo post.
3. Monitorar o alert log em busca de ORA-00202 e ORA-00210. Eles costumam aparecer antes de um incidente maior.

## Conclusão

Perder uma cópia do controlfile deixa o banco parado no NOMOUNT, com um ORA-00205 que não diz qual arquivo falta. O alert log diz. Com o controlfile multiplexado, a correção é copiar a cópia boa para o lugar da perdida e subir o banco, sem RMAN, sem restore e sem perder nenhum dado.

Se o seu banco ainda roda com um controlfile só, este é o momento de multiplexar: são cinco minutos de janela que transformam um desastre em uma troca de arquivo.

No próximo post, o cenário piora: todas as cópias somem. Quantas cópias do controlfile o seu banco tem hoje?

Veja também: [Como restaurar o SPFILE perdido no Oracle com RMAN](#post-como-restaurar-o-spfile-perdido-no-oracle-com-rman).

## Referências

- [Oracle Database Administrator's Guide: Managing Control Files](https://docs.oracle.com/en/database/oracle/oracle-database/21/admin/managing-control-files.html)
- [Oracle Database 19c Reference: CONTROL_FILES](https://docs.oracle.com/en/database/oracle/oracle-database/19/refrn/CONTROL_FILES.html)
- [Oracle Error Help: ORA-00205](https://docs.oracle.com/error-help/db/ora-00205)
- [Oracle Backup and Recovery User's Guide: Performing User-Managed Recovery, Advanced Scenarios](https://docs.oracle.com/en/database/oracle/oracle-database/26/bradv/user-managed-recovery-advanced.html)

Por hoje é isso, pessoal. Espero que esse conteúdo ajude de alguma forma. Caso tenham alguma dúvida, podem me mandar um e-mail com o título da postagem, assim como sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!
