---
title: "Como restaurar o SPFILE perdido no Oracle com RMAN"
date: 2026-12-19
tech: Oracle
topic: Backup, Arquitetura interna
summary: "O banco não sobe porque o SPFILE sumiu? Veja como restaurar o arquivo de parâmetros a partir do autobackup do controlfile com o RMAN, com o passo a passo completo e o plano B usando o alert log."
---

Olá, pessoal! Hoje vou tratar de um assunto que todo mundo já deve ter passado: aquele stop/start no ambiente para alteração de algum parâmetro, ou um patch que foi aplicado e o banco não sobe depois. São alguns dos casos que vocês já devem ter enfrentado por aí. E tem N motivos que podem gerar isso: uma limpeza errada de arquivos, uma troca de ORACLE_HOME que deixou para trás os arquivos ou até mesmo o `rm -rf` na pasta errada.

Neste post vou compartilhar com vocês como restaurar o SPFILE do banco de dados quando ele é perdido.

## O que é o SPFILE

O SPFILE é o arquivo binário de parâmetros que a instância lê no `STARTUP NOMOUNT`, antes mesmo de abrir o controlfile. Sem ele, a instância não sobe, mesmo com todos os datafiles intactos.

- **Onde fica:** em Linux, `$ORACLE_HOME/dbs/spfile<SID>.ora`.
- **Ordem de busca no startup:** `spfile<SID>.ora`, depois `spfile.ora` e por último o PFILE texto `init<SID>.ora`. Se nenhum existe, o startup falha.
- **Por que se perde:** limpeza de diretório feita errada, um `rm` no lugar errado, falha de disco ou um patch que recria o ORACLE_HOME.

![Os estágios do STARTUP: NOMOUNT lê o SPFILE, MOUNT lê o controlfile e OPEN abre datafiles e redo logs](assets/posts/como-restaurar-o-spfile-perdido-no-oracle-com-rman-01.png)

> OBS: Se o autobackup do controlfile está ligado, cada backup do RMAN já leva uma cópia do SPFILE junto.

## Preparando o laboratório e o backup

Antes de quebrar qualquer coisa, colete três informações e garanta um backup com o SPFILE dentro:

```sql
SELECT dbid, name FROM v$database;
SHOW PARAMETER spfile
SHOW PARAMETER db_recovery_file_dest;
```

![DBID, caminho do SPFILE e destino da área de recuperação](assets/posts/como-restaurar-o-spfile-perdido-no-oracle-com-rman-02.png)

Agora, no RMAN, ligue o autobackup do controlfile e faça o backup do banco:

```
rman target /

CONFIGURE CONTROLFILE AUTOBACKUP ON;
BACKUP DATABASE PLUS ARCHIVELOG;
LIST BACKUP OF SPFILE;
```

![Execução do CONFIGURE CONTROLFILE AUTOBACKUP ON e início do BACKUP DATABASE PLUS ARCHIVELOG](assets/posts/como-restaurar-o-spfile-perdido-no-oracle-com-rman-03.png)

Final do backup:

![Final do backup, com o autobackup do controlfile e do SPFILE](assets/posts/como-restaurar-o-spfile-perdido-no-oracle-com-rman-04.png)

> OBS: Acima podemos ver que a última ação feita foi o backup do SPFILE.

Aqui está o nosso backup do SPFILE:

![LIST BACKUP OF SPFILE mostrando o backup com o SPFILE incluído](assets/posts/como-restaurar-o-spfile-perdido-no-oracle-com-rman-05.png)

Neste ponto também podemos criar uma cópia do SPFILE que está em memória, mas esse método serve apenas como uma precaução e não deve substituir o backup do SPFILE via RMAN com `CONTROLFILE AUTOBACKUP ON`.

**Realizando o backup do SPFILE da memória:**

```
sqlplus / as sysdba

CREATE PFILE='/tmp/init_orcl_contingencia.ora' FROM SPFILE;
```

![Criação do PFILE de contingência em /tmp](assets/posts/como-restaurar-o-spfile-perdido-no-oracle-com-rman-06.png)

## Simulando a perda do SPFILE

Derrube o banco, renomeie o SPFILE (renomear é mais seguro que apagar) e tente subir. Confirme antes que não existe um `init<SID>.ora` em `$ORACLE_HOME/dbs`. Se existir, o Oracle sobe por ele e a simulação não funciona.

```
sqlplus / as sysdba

SHUTDOWN IMMEDIATE;
```

![Shutdown immediate do banco](assets/posts/como-restaurar-o-spfile-perdido-no-oracle-com-rman-07.png)

Renomeando os arquivos de parâmetros:

![Renomeando o initorcl.ora e o spfileorcl.ora para _old](assets/posts/como-restaurar-o-spfile-perdido-no-oracle-com-rman-08.png)

## Subindo o banco e vendo o que acontece

```
sqlplus / as sysdba

STARTUP
```

![Startup falhando com ORA-01078 e LRM-00109](assets/posts/como-restaurar-o-spfile-perdido-no-oracle-com-rman-09.png)

Aqui podemos ver o erro, onde ele não identificou o arquivo: `LRM-00109: could not open parameter file '/u01/app/oracle/dbs/initorcl.ora'`.

## Restaurando o SPFILE com o RMAN

Conecte no RMAN, informe o DBID que anotamos no início e suba a instância em NOMOUNT:

```
rman target /

SET DBID 1746525732;
STARTUP NOMOUNT;
```

![RMAN com SET DBID e STARTUP NOMOUNT sem arquivo de parâmetros](assets/posts/como-restaurar-o-spfile-perdido-no-oracle-com-rman-10.png)

> OBS: O RMAN mostra o erro de parâmetros e, em seguida, avisa que está iniciando a instância sem arquivo de parâmetros para recuperar o SPFILE. Ele está subindo uma instância mínima, só para o restore.

**Restaure o SPFILE do autobackup.** O comando muda conforme o lugar onde está o backup. Como a instância temporária não conhece a FRA, é preciso informar o caminho.

- **Autobackup na FRA:**

```
RESTORE SPFILE FROM AUTOBACKUP RECOVERY AREA '/u01/app/oracle/recovery_area' DB_NAME 'ORCL';
```

- **Autobackup num diretório próprio, com formato %F:**

```
SET CONTROLFILE AUTOBACKUP FORMAT FOR DEVICE TYPE DISK TO '/backup/%F';
RESTORE SPFILE FROM AUTOBACKUP;
```

- **Arquivo de backup conhecido:**

```
RESTORE SPFILE FROM '/backup/c-1234567890-20261219-00';
```

Nas duas primeiras opções, o `SET DBID` do passo anterior é obrigatório, porque o RMAN procura os arquivos pelo DBID no nome.

> OBS: Acima estão algumas das abordagens para seguir com o restore do SPFILE.

Como fizemos o backup em disco, na FRA, vamos usar o comando com o caminho da FRA para realizar o restore:

```
RESTORE SPFILE FROM AUTOBACKUP RECOVERY AREA '/u01/app/oracle/recovery_area' DB_NAME 'ORCL';
```

![Restore do SPFILE a partir do autobackup na FRA concluído](assets/posts/como-restaurar-o-spfile-perdido-no-oracle-com-rman-11.png)

Agora, se olharmos na nossa pasta `dbs`, devemos ver o arquivo restaurado:

![Pasta dbs com o spfileorcl.ora restaurado](assets/posts/como-restaurar-o-spfile-perdido-no-oracle-com-rman-12.png)

Agora podemos seguir iniciando o ambiente:

```
STARTUP FORCE;
SHOW PARAMETER spfile;
```

![STARTUP FORCE com o banco aberto e o parâmetro spfile apontando para o arquivo restaurado](assets/posts/como-restaurar-o-spfile-perdido-no-oracle-com-rman-13.png)

## Plano B: e se não existir nenhum backup do SPFILE?

Identificamos que não temos mais os arquivos de SPFILE e init na pasta `dbs`. Ainda tem salvação?

Sim. A cada startup, o alert log lista os parâmetros não padrão em uso. Copie esse trecho do último startup bem-sucedido para um `init<SID>.ora`, suba com ele e recrie o SPFILE. No SQL*Plus:

```
STARTUP PFILE='/u01/app/oracle/product/19.0.0/dbhome_1/dbs/initORCL.ora';

CREATE SPFILE FROM PFILE;

STARTUP FORCE;
```

## Conclusão

Perder o SPFILE assusta: o banco não passa nem do NOMOUNT, e o startup devolve ORA-01078 e LRM-00109. Mas, como os datafiles e o controlfile continuam intactos, a recuperação é curta. Com o DBID anotado e o autobackup do controlfile ligado, bastam três comandos no RMAN: `SET DBID`, `STARTUP NOMOUNT` e `RESTORE SPFILE FROM AUTOBACKUP`. Depois é só reiniciar a instância, sem restore de datafiles e sem recover.

A lição vai além do SPFILE. Um backup que nunca foi restaurado é só uma promessa. Reserve uma hora, suba um laboratório e repita este teste. No dia em que acontecer em produção, você já vai saber o caminho.

Dessa forma, deixo aqui algumas recomendações para se prevenir contra esses casos:

1. Manter `CONFIGURE CONTROLFILE AUTOBACKUP ON` em todos os bancos.
2. Guardar o DBID de cada banco num lugar fora do servidor, como o inventário ou a wiki da equipe.
3. Se o SPFILE sumir com a instância ainda no ar, não derrube o banco: `CREATE SPFILE FROM MEMORY;` (11g em diante) recria o arquivo a partir dos parâmetros em uso.

E você, já testou o restore do seu SPFILE?

## Referências

- [Oracle Database 19c Backup and Recovery User’s Guide: Performing RMAN Recovery, Advanced Scenarios](https://docs.oracle.com/en/database/oracle/oracle-database/19/bradv/rman-recovery-advanced.html): seção “Restoring the Server Parameter File”, com o restore a partir do autobackup, o SET DBID e a instância temporária.
- [Oracle Database 19c Concepts: Oracle Database Instance](https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/oracle-database-instance.html): os estágios NOMOUNT, MOUNT e OPEN e o papel do parâmetro CONTROL_FILES.
- [SQL*Plus 19c User’s Guide: STARTUP](https://docs.oracle.com/en/database/oracle/oracle-database/19/sqpug/STARTUP.html): sintaxe do STARTUP e local padrão do arquivo de parâmetros em $ORACLE_HOME/dbs.
- [Oracle Database 19c SQL Language Reference: CREATE SPFILE](https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-SPFILE.html): CREATE SPFILE FROM PFILE e FROM MEMORY.
- [Oracle by Example: Recover a Lost or Damaged Server Parameter File](https://docs.oracle.com/en/database/oracle/oracle-database/18/tutorial-recover-a-lost-or-damaged-server-parameter-file/index.html): tutorial oficial do plano B, montando o PFILE a partir do alert log.
- [My Oracle Support, Doc ID 293698.1: Troubleshooting SPFILEs and PFILEs](https://support.oracle.com/knowledge/Oracle%20Database%20Products/293698_1.html): nota de suporte com erros comuns de SPFILE. Exige login no My Oracle Support.

Por hoje é isso, pessoal. Espero que esse conteúdo ajude de alguma forma. Caso tenham alguma dúvida, podem me mandar um e-mail com o título da postagem, assim como sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!
