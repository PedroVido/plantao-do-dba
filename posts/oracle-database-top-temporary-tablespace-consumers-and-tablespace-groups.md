---
title: Oracle Database - Top temporary Tablespace consumers and Tablespace Groups
date: 2026-11-16
tech: Oracle
topic: Administração
summary: Nessa postagem vou compartilhar com vocês um script o qual desenvolvi para analisar os maiores consumidores de temp. Quem nunca se deparou com processos absurdos...
---

Nessa postagem vou compartilhar com vocês um script o qual desenvolvi para analisar os maiores consumidores de temp. Quem nunca se deparou com processos absurdos executando no banco de dados causando lentidão no ambiente e o problema era na TEMP, ou então, algum espertinho executando uma consulta de teste no ambiente de produção na calada da noite? Esses são alguns dos casos que podem acontecer e saber identificar rapidamente qual usuário, máquina, query e há quanto tempo isso estava executando vão te ajudar a montar um RCA efetivo pois a indisponibilidade do ambiente mesmo que por alguns minutos vai exigir explicações. Não apenas sair matando sessões na esperança de liberar algum espaço na TEMP e o problema milagrosamente resolver.

Geralmente quando temos problemas de temp vamos ver na V$Session algo como "Statment Suspended" esse é o primeiro indicativo sobre o esgotamento da Temporária.

Mas quem usa a tablespace temporária? Entender para qual finalidade a Tablespace Temporária serve vai te ajudar a escrever melhor seu código e a instruir o desenvolvedor sobre como usar a temp de maneira eficiente.

Uma tablespace temporária, como o próprio nome diz, armazena os dados temporários que existem apenas durante a sessão do banco de dados.

O Oracle usa tablespaces temporários para melhorar a simultaneidade de múltiplas operações de ordenação que excedem a capacidade de memória. Além disso, o Oracle guarda tabelas temporárias, índices, B-trees e LOBs nesses tablespaces temporários.

Ou seja, o seu "order by" usa a temp para ordenar os seus registros em memória. Agora pense em uma consulta que executa todo dia e traz alguns milhões de registros ordenados por valor, ou por nome, ou qualquer outro campo, está usando a TEMP.

Abaixo a query:

```
-- ########################################################################################################
--                                                                                                       --
-- File Name     : temp.sql                                                                              --
-- Description   : Displays info about temp usage.                                                       --
-- Comments      : N/A                                                                                   --
-- Requirements  : Access to the GV$ views.                                                              --
-- Call Syntax   : @temp                                                                                 --
-- Last Modified : 07/07/2023                                                                            --
-- Author        : Pedro Vido - https://pedrovidodba.blogspot.com                                        --
--                                                                                                       --
-- ########################################################################################################
SET SQLFORMAT


PROMP Situacao da tablespace temp
PROMP ======================================================================================


SET LINES 400
COL TABLESPACE FORMAT A15
COL SIZE_GB FORMAT 999,999,999.99
COL ALLOCATED_GB FORMAT 999,999,999.99
COL FREE_GB FORMAT 999,999,999.99
SELECT TABLESPACE_NAME AS TABLESPACE, 
       TABLESPACE_SIZE/1024/1024/1024 SIZE_GB, 
	   ALLOCATED_SPACE/1024/1024/1024 ALLOCATED_GB, 
	   FREE_SPACE/1024/1024/1024 FREE_GB
FROM DBA_TEMP_FREE_SPACE;




PROMP TOP SQL ID usando TEMP atualmente
PROMP ======================================================================================


SET LINES 400
SET PAGES 100
COL DATA FORMAT A20
COL USERNAME FORMAT A30
COL INST_ID FORMAT 99
COL SQL_ID FORMAT a15
COL temp_size HEADING "Temp Size (MB)" FORMAT 999,999,999,999
SELECT TO_CHAR(SYSDATE,'DD/MM/YYYY HH24:MI:SS') AS DATA,
NVL(a.username, '(oracle)') AS username,
a.sql_id,
ROUND( sum((b.blocks*p.value)/1024/1024),2) AS temp_size
FROM gv$session a, gv$sort_usage b, gv$parameter p
WHERE p.name = 'db_block_size' 
AND a.saddr = b.session_addr
AND a.inst_id=b.inst_id 
AND a.inst_id=p.inst_id
group by NVL(a.username, '(oracle)'), a.sql_id, TO_CHAR(SYSDATE,'DD/MM/YYYY HH24:MI:SS')
ORDER BY temp_size desc;




PROMP Consumo de TEMP por Sessao (GV$SESSION)
PROMP ======================================================================================
SET LINES 9999
SET PAGES 100
COL DATA FORMAT A20
COL USERNAME FORMAT A15
COL INST_ID FORMAT 99
COL SQL_ID FORMAT a15
COL osuser FORMAT A25
COL EVENT FORMAT a30 trunc
COL temp_size HEADING "Temp Size (MB)" FORMAT 999,999,999


break on report on tablespace
compute avg sum label "Total : " of temp_size on report




SELECT 
b.tablespace,
TO_CHAR(LOGON_TIME,'DD/MM/YYYY HH24:MI:SS') AS LOGON_TIME,
NVL(a.username, '(oracle)') AS username,
a.osuser,
a.sid,
a.serial#,
a.inst_id,
a.sql_id,
a.status,
a.event,
ROUND( sum((b.blocks*p.value)/1024/1024),2) AS temp_size
FROM gv$session a, gv$sort_usage b, gv$parameter p
WHERE p.name = 'db_block_size' 
AND a.saddr = b.session_addr
AND a.inst_id=b.inst_id 
AND a.inst_id=p.inst_id
group by NVL(a.username, '(oracle)'), 
         SID, a.osuser,
		 b.tablespace, 
		 a.sid,
		 a.inst_id, 
		 a.sql_id,
		 a.serial#, 
		 a.status, 
		 a.event,  
		 TO_CHAR(LOGON_TIME,'DD/MM/YYYY HH24:MI:SS')
ORDER BY temp_size desc;


PROMP Consumo de TEMP por Sessao (GV$SESSION) - Detalhado
PROMP ======================================================================================


SET LINES 300;
SET PAGES 5000;
COLUMN USERNAME FOR A28;
COLUMN MACHINE FOR A33;
COLUMN LOCKWAIT FOR A8;
COLUMN PROGRAM FOR A30 TRUNC;
COLUMN EVENT FOR A30;
COLUMN OSUSER FOR A20;
COLUMN SCHEMANAME FOR A30;
COLUMN MODULE FOR A35;
COLUMN SID_SERIAL FOR A25;
--COLUMN TEMP_SIZE FOR A15;
COLUMN TEMP_SIZE HEADING "Temp Size (GB)" FORMAT A15;
COLUMN TABLESPACE FORMAT A15;
COLUMN LAST_CALL_ET FORMAT A15;


--TEMP 
SELECT B.TABLESPACE,
       ROUND(((B.BLOCKS*P.VALUE)/1024/1024/1024),2)||' GB' AS TEMP_SIZE,
       A.SID||','||A.SERIAL#||','||A.INST_ID AS SID_SERIAL,
       NVL(A.USERNAME, '(oracle)') AS USERNAME,
       A.OSUSER,
	  A.SQL_ID,
       A.PROGRAM,
       A.EVENT,
       A.STATUS,
	   TRUNC(A.LAST_CALL_ET / (60 * 60 * 24)) || 'D ' ||
           TRUNC(MOD(A.LAST_CALL_ET / (60 * 60 * 24),
                     TRUNC(A.LAST_CALL_ET / (60 * 60 * 24))) * 24) || 'H ' ||
           TRUNC(MOD((MOD(A.LAST_CALL_ET / (60 * 60 * 24),
                          TRUNC(A.LAST_CALL_ET / (60 * 60 * 24))) * 24),
                     TRUNC(MOD(A.LAST_CALL_ET / (60 * 60 * 24),
                               TRUNC(A.LAST_CALL_ET / (60 * 60 * 24))) * 24)) * 60) || 'M ' ||
           TRUNC(MOD((MOD((MOD(A.LAST_CALL_ET / (60 * 60 * 24),
                               TRUNC(A.LAST_CALL_ET / (60 * 60 * 24))) * 24),
                          TRUNC(MOD(A.LAST_CALL_ET / (60 * 60 * 24),
                                    TRUNC(A.LAST_CALL_ET / (60 * 60 * 24))) * 24)) * 60),
                     (TRUNC(MOD((MOD(A.LAST_CALL_ET / (60 * 60 * 24),
                                     TRUNC(A.LAST_CALL_ET / (60 * 60 * 24))) * 24),
                                TRUNC(MOD(A.LAST_CALL_ET / (60 * 60 * 24),
                                          TRUNC(A.LAST_CALL_ET / (60 * 60 * 24))) * 24)) * 60))) * 60) || 'S ' AS LA
FROM   GV$SESSION A,
       GV$SORT_USAGE B,
       GV$PARAMETER P
WHERE  P.NAME  = 'db_block_size'
AND    A.SADDR = B.SESSION_ADDR
AND    A.INST_ID=B.INST_ID
AND    A.INST_ID=P.INST_ID
AND    A.SQL_ID IS NOT NULL
--AND    ROUND(((B.BLOCKS*P.VALUE)/1024/1024/1024),2) > '0.02'
ORDER BY B.TABLESPACE, B.BLOCKS desc;
```

***OBS: O script acima faz uso das GV$ views, assim conseguimos cobrir tanto ambientes RAC como Single.*Resultado da query:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgvLMbU5C8dkNc2HZG7lpE_xW1IjGKxUEaBUL6njmoDx8LXoSMKJcYK60HNHXXNGdsAjQYskK2DfEBSiAidkARwvmvNYuQzqBlwMah5AjZVDdDqlv2MbOYWMjPJRK736ribbkrIQN04aOJl5cJlzO4U71CvBaQqrbJXTIuXBDn1iH_Gorgonk9F-t0Y2IBl/w662-h349/image.png)

O script mostra:

- Tamanho das tablespaces Temporárias que temos criadas no nosso ambiente
- Tamanho total, Alocado e Free das tablespaces Temporárias
- Top SQL_IDs usando as Temporárias
- Descritivo das Sessões usando a Temp com info de Db user, Temp Size em MB, SQL_ID, SQL_TEXT, Logon_time, instance_id entre outros campos úteis

E se for preciso analisar algum histórico? Como consigo identificar qual foi o consumo da TEMP há uma semana atrás no mesmo horário, ou há um mês atrás ?

Aqui também deixo uma consulta que uso para analisar um período retroativo e identificar possíveis GAPs.

Abaixo a query:

```
-- ########################################################################################################
--                                                                                                       --
-- File Name     : hs_temp.sql                                                                           --
-- Description   : Displays info about temp usage historical.                                            --
-- Comments      : N/A                                                                                   --
-- Requirements  : Access to the DBA views.                                                              --
-- Call Syntax   : @hs_temp                                                                              --
-- Last Modified : 11/11/2026                                                                            --
-- Author        : Pedro Vido - https://pedrovidodba.blogspot.com                                        --
--                                                                                                       --
-- ########################################################################################################
SET LINESIZE 999
SET PAGESIZE 1000
SET LONG 1000000
SET LONGCHUNKSIZE 1000000
SET TRIMSPOOL ON
COLUMN sample_time     FORMAT A19
COLUMN instance_number FORMAT 9999       HEADING "INST"
COLUMN username        FORMAT A20
COLUMN sql_id          FORMAT A13
COLUMN session_id      FORMAT 999999
COLUMN session_serial  FORMAT 999999
COLUMN temp_mb         FORMAT 999999990.00
COLUMN temp_gb         FORMAT 999,999,999,999
COLUMN sql_text        FORMAT A50 WORD_WRAPPED trunc
-- Informe o período desejado
DEFINE DATA_INICIO = '2026-11-11 01:50:00';
DEFINE DATA_FIM    = '2026-11-11 19:59:59';
SELECT
    TO_CHAR(ash.sample_time, 'YYYY-MM-DD HH24:MI:SS') AS sample_time,
    ash.instance_number,
    NVL(u.username, 'UNKNOWN') AS username,
    ash.sql_id,
    ash.session_id,
    ash.session_serial# AS session_serial,
	ash.PROGRAM,
--    ROUND(ash.temp_space_allocated / 1024 / 1024, 2) AS temp_mb,
    ROUND(ash.temp_space_allocated / 1024 / 1024 / 1024, 2) AS temp_gb,
    DBMS_LOB.SUBSTR(st.sql_text, 4000, 1) AS sql_text
FROM dba_hist_active_sess_history ash
LEFT JOIN dba_users u
       ON u.user_id = ash.user_id
LEFT JOIN dba_hist_sqltext st
       ON st.dbid   = ash.dbid
      AND st.sql_id = ash.sql_id
WHERE ash.sample_time >= TO_TIMESTAMP(
          '&DATA_INICIO',
          'YYYY-MM-DD HH24:MI:SS')
  AND ash.sample_time <= TO_TIMESTAMP(
          '&DATA_FIM',
          'YYYY-MM-DD HH24:MI:SS')
  AND ash.temp_space_allocated > 10
  AND u.USERNAME='US_MSAF'
  AND st.sql_text is not null
ORDER BY
    ash.sample_time,
    ash.temp_space_allocated DESC;
```

***OBS: Nesse script faço uso da view "dba_hist_active_sess_history" (ASH) que faz parte do Diagnostic Pack. O ASH foi introduzido pela primeira vez no Oracle 10g. O ASH não pode ser usado a menos que o Enterprise Manager Diagnostic Pack esteja licenciado.*Resultado da query:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiau5SUBaQsf6eLF7L2LfPsQCGPreXofILwWvHWLOnlWEZqDBvSauGDfZBlo4GRQjKv1kEjTiuwQ6TF61Vv3lcXMsHfDRjpq5xrysIbcIgWrWFxo3HcMEywQJ7kmeHUaKNAMgTOA0bxyd3WHTg68hUQ9wyozZHY3v1y0H0QPz4D64uogicdbDq7QW7WJL-V/w664-h176/image.png)

Aqui temos o SAMPLE_TIME, a instância, consumo de Temp em GB, sql_text e mais alguns campos úteis de acordo com o filtro de data que passamos na query (Campos grifados em vermelho.)

Dessa forma conseguimos identificar problemas e desvios de consumo de TEMP tanto em tempo de execução (Problema acontecendo) quanto retroativamente para uma análise detalhada de causa raiz do problema (RCA).

Dessa forma temos várias maneiras de usar a TEMP, podemos segregar a TEMP por usuário, ou seja, criar uma TEMP exclusiva para usuários que executam consultas no banco, assim, se por ventura a TEMP desse user esgotar não corremos o risco de parar o ambiente inteiro ou então, podemos criar um grupo de Tablespaces Temporárias e deixar o Oracle distribuir a carga, a maneira com que você vai resolver o problema depende muito do ambiente e do problema que está tendo.

Temporary Tablespace Group:

Um grupo de tablespaces permite que um usuário utilize espaço temporário de múltiplos tablespaces.

Um grupo de tablespaces tem as seguintes características:

- Ele contém pelo menos um tablespace. Não há limite explícito para o número máximo de tablespaces que podem estar contidos em um grupo.
- Ele compartilha o namespace dos tablespaces, então seu nome não pode ser igual ao de nenhum tablespace.

OBS: Usar um grupo de tablespace, em vez de um único tablespace temporário, pode resolver problemas causados quando um tablespace não é suficiente para armazenar os resultados de uma ordenação, especialmente em uma tabela que tem muitas partições. Um grupo de tablespace permite que os servidores de execução paralela, em uma única operação paralela, usem múltiplos tablespaces temporários.

Criando um grupo de Tablespaces:

```
##With Create Tablespace	

CREATE TEMPORARY TABLESPACE TEMP1
TEMPFILE '/u02/oradata/temp02.dbf'
SIZE 2G
TABLESPACE GROUP temp_gp;


##With Alter Tablespace	

ALTER TABLESPACE TEMP TABLESPACE GROUP temp_gp;


##Remove A Group Member

ALTER TABLESPACE TEMP1 TABLESPACE GROUP '';

 
## Default Temporary Tablespace Assignment
## Make a group the default group

ALTER DATABASE orcl DEFAULT TEMPORARY TABLESPACE temp_gp;


## View group informations

SELECT *
FROM DBA_TABLESPACE_GROUPS;
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgA4X3-_Epi4fVnEHtSfwrFR4dHfELnv-df6U7u49H9s1sxuM_IX9nAW3r88_a8Y9zac3QilZJdRZ6ntJewk77ExI9ZuAMAc1eq5vH3ibzhgIU56aKxvF_4AUrzOzOVq-vpNS4gLyZMf7SWUQMxpnwsWQU94ZrC3TBgeWDqOyNDG68G8Of5vUxnoJxOuLAM/w661-h314/image.png)

Conclusão:

- O que é uma tablespace Temporária
- Como identificar consumidores de TEMP
- Como identificar Consumidores de TEMP usando as views ASH
- Como criar Grupos de Tablespaces
- Como adicionar novas tablespaces a um grupo
- Como remover uma tablespace de um grupo
- Como definir um grupo de tablespaces como Padrão

Referências:

- [Managing Tablespaces](https://docs.oracle.com/en/database/oracle/oracle-database/26/admin/managing-tablespaces.html)
- [Oracle Tablespace Groups](https://www.psoug.org/reference/tbspgroup.html)

Por hoje é isso pessoal, espero que esse conteúdo ajude de alguma forma e caso tenham alguma dúvida podem deixar aqui nos comentários ou me mandar via E-mail com Título da postagem, meu E-mail para envio de dúvidas e sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!!
