---
title: Oracle Database 26i - New Features - BAR_CHART Function
date: 2026-11-16
tech: Oracle
topic: Administração
summary: A feature veio, e por que não usar? Ela deixa o output visualmente mais didático para quem não é técnico olhar e entender do que se trata.
---

Olá Pessoal! Hoje trago uma das novas Features que vieram com a nova versão 26i da Oracle IA Database, feature simples mas que facilita a nossa vida na hora de montar uma query limpa e que torna simples montar um gráfico em barras, o que parece luxo para alguns.

A feature veio, e por que não usar? Ela deixa o output visualmente mais didático para quem não é técnico olhar e entender do que se trata.

Estamos falando do BAR_CHART Function. Oque antes usávamos lpad pra cá, rpad pra lá para montar um gráfico aceitável, agora em forma de função simples e fácil de usar e entender.

Syntax:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjGx9ugOtER_VEZ3U_wV_jWLPpn62wWOwk-vlBMm5SielEilA98w4j8Y72od3gKuS5w6Qsxtmzd0kzuige3LWSgO-6ncsT0UkkZVZF5lSW0TIxvWMDI_BvSpmXsGjeRyw398Lihei8uB5Dw-jfL7mN5bWVjZxnbObL8OV_im1Es6iudPR8-PSPjIkq5YhMT/w672-h105/image.png)

A função BAR_CHART exige o argumento de valor. Você pode opcionalmente especificar máximo, mínimo, largura e símbolo, nessa ordem. Se você especificar um argumento opcional, também precisa especificar todos os argumentos opcionais anteriores.

Semântica: Value

O primeiro argumento valor é uma expressão numérica ou booleana que determina o comprimento da barra. Pode ser um número literal, valor de coluna, variável de ligação ou outra expressão numérica ou booleana. Para um valor numérico, o BAR_CHART mapeia o valor para uma barra entre comprimento 0 e largura, com base no intervalo entre mínimo e máximo. Se o valor for menor que o mínimo, ele é tratado como mínimo. Se o valor for maior que o máximo, ele é tratado como máximo. Se o valor for nulo, a função retorna nulo. Para um valor booleano, TRUE é tratado como 1 e FALSE como 0.

Maximum

O segundo argumento máximo especifica o limite superior da escala. Pode ser um número literal, valor de coluna, variável de ligação ou outra expressão numérica. O padrão é 100 para valores numéricos e 1 para valores booleanos. Se máximo for nulo, ou se for menor que o mínimo, a função retorna nulo.

Minimum

O terceiro argumento mínimo especifica o limite inferior da escala. Pode ser um literal numérico, valor de coluna, variável vinculada ou outra expressão numérica. O padrão é 0. Se o mínimo for nulo, ou se for maior que o máximo, a função retorna nulo. O intervalo padrão de 0 a 100 é útil para exibir valores percentuais.

Width

O quarto argumento largura especifica o número de caracteres na barra. Pode ser um literal numérico, valor de coluna, variável vinculada ou outra expressão numérica. Especifique um valor não nulo de 1 a 1000. O padrão é 10 para valores numéricos e 1 para valores booleanos. Se a barra não preencher a largura especificada, o resultado é preenchido com espaços. Um valor pequeno não nulo pode, portanto, gerar um resultado contendo apenas espaços, o que o distingue de um valor nulo.

Symbol

O quinto argumento, símbolo, especifica o caractere usado para desenhar a barra. Pode ser um literal de caractere, valor de coluna, variável bind ou outra expressão de caractere. O valor deve conter exatamente um caractere. Um valor nulo ou vazio não é permitido. Em um banco de dados não UTF-8, o símbolo precisa ser um caractere ASCII de 7 bits. O padrão é '#'.

Em um banco de dados UTF-8, o símbolo pode ser um caractere Unicode. O padrão é '|'. Quando você especifica '|', a função pode exibir blocos completos e parciais. Isso permite até nove larguras de blocos fracionárias e resultados mais precisos quando a largura é pequena. Outros símbolos são exibidos como caracteres inteiros.

Você pode usar BAR_CHART na lista de seleção, na cláusula ORDER BY ou na cláusula GROUP BY. Também é possível concatenar os resultados do gráfico. Quando você agrupa pelo BAR_CHART, diferentes valores de entrada que produzem a mesma barra são colocados no mesmo grupo.

Vamos aos exemplos e ao final um exemplo de aplicação em uma query real que executamos no dia a dia.

Usando a Largura Padrão:

A escala padrão é de 0 a 100 e a largura padrão da barra é de 10 caracteres. Por exemplo:

```
SELECT sal, BAR_CHART(sal/50)
FROM emp;
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg3apDC5qS9YoUpXrmgidx08Q6ZSL3B3kY51iTJOSpTrGEi5EUU2NEGthBXwR3A305sg8NI_9vTNFS9VXM5vWp3jN7jWmGF6iaWutS_npdj_jSWgArMFz4D-1XdsIAzjfZijBMJcPwUfpFKiAFFWfjoM4-xMcila3Q8eXOneC-wWNn-7dG1A8xKPzdjBj7w/w663-h502/image.png)

Este exemplo divide cada valor SAL por 50. Um salário de 800 produz uma barra curta, enquanto um salário de 5000 preenche a barra. Os caracteres usados para a barra dependem do conjunto de caracteres do banco de dados.

Usando Diferentes Conjuntos de Caracteres e Símbolos:

Por exemplo, em um banco de dados que não é UTF-8, a seguinte instrução usa '#' como o caractere de barra:

```
SELECT sal, BAR_CHART(sal/50, 100, 0, 10, '#')
FROM emp;
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhuQWC25Ycz_WE82vDUcyXzfS-mvukey5MDZNM6BBMaLCkKAGegInu7a-0xM25mJGjsjqgnzzGniBLW8G-9LyfBpSsmbXLJiCto8XP2fwvm_eRlkXRWDtnfZb8nBa3VLhOlTlIK5qaPbQ09fcnBAamVY3pUPeC39PaibPQOEtx9dEoKK7jusemTI4ZhuHNW/w666-h540/image.png)

Este exemplo especifica explicitamente o intervalo numérico padrão e a largura.

Em um banco de dados UTF-8, você pode usar um caractere Unicode e comparar o resultado produzido por símbolos diferentes:

```
SELECT sal, BAR_CHART(sal/50, 100, 0, 2, '|'), BAR_CHART(sal/50, 100, 0, 2, '#')
FROM emp;
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjjrFeUpIDdMf7IJpCfylznIUjRob6YGuTYPaM7saWhecZxzBv3iEFn1sv3aQ3AR7-LA-j-7l1BzygDVsYe8uee3KTjOXAr8xoy0u6W9J4PVD3hnJn246AgpyJAQi7UmwmNnYDg3QwPqgxuBJ5ZildHFDIwFpk-9tT65yG_es8rUFTdBov8kGXxIwFPBbM2/w667-h525/image.png)

Este exemplo compara '|' com '#' em uma largura de dois caracteres. A versão com '|' pode mostrar um bloco parcial, enquanto a versão com '#' usa caracteres inteiros.

Usando Expressões Booleanas

Por exemplo, a seguinte instrução exibe barras de um caractere para três condições booleanas:

```
SELECT BAR_CHART(sal > 2000) "A",
       BAR_CHART(comm IS NOT NULL) "B",
       BAR_CHART(job = 'MANAGER') "C"
FROM emp;
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg2bwsinUiB56qqF2t7cuhGjeaBkIYwDgY2FKRCGFnOFl3tHFzYNjrqU7hb8Ray8al6WLsjDF1jAhaqCwKonSN7syVhxgWXv9b8AhP5tc4itdPkUOSlOIDfyj_PoMmkJZqUTQM17YsisGFjWpfIQhcui8s_T8Yqsp7M7staoDvJOHyx1W5SPfu4k45NmUa7/w666-h528/image.png)

Este exemplo retorna uma barra para cada resultado VERDADEIRO e um espaço para cada resultado FALSO.

Você também pode especificar o intervalo, a largura e o símbolo para uma expressão Booleana. Por exemplo:

```
SELECT ename,
       BAR_CHART(sal >= 1000, 1, 0, 1, '') AS high_salary
FROM emp;
```

Este exemplo mostra '#' quando o salário é pelo menos 10000 e um espaço caso contrário.

Escolhendo um Símbolo para Cada Linha

Por exemplo, em um banco de dados UTF-8, você pode usar uma expressão CASE para escolher um símbolo de acordo com o cargo do funcionário:

```
col BARRA for a50
SELECT ename,
       BAR_CHART(sal/50, 100, 0, 20,
         CASE
           WHEN job = 'CLERK' THEN '📁'
           WHEN job = 'MANAGER' THEN '😡'
           WHEN job = 'SALESMAN' THEN '💰'
           WHEN job = 'ANALYST' THEN '📓'
           WHEN job = 'PRESIDENT' THEN '🍺'
           ELSE '*' 
         END) as BARRA
FROM emp;
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEipZS9xMBp5SxS54zm6AzmTYy7pncScAo8N22KZX9qf_5JGXBUQ7h4PDytGgYlI13CLV3aeQbLgwpPb1SdtqHrkS1v7ItPgq3-sIigYMGziVCTZlGndhIQNklaNUVlZ_zOcV7Zkfl6b5yx9iohQR4CDmYPbG0hhNATb3BLSuBDGFpPTvI3jsPF9nNSviK9m/w664-h403/image.png)

Este exemplo mostra o símbolo selecionado para cada linha. Esses símbolos são exibidos como caracteres completos, não como blocos parciais.

Concatenando Barras

Por exemplo, em um banco de dados UTF-8, você pode combinar várias barras para representar partes separadas de uma escala:

```
col BARRA for a100
SELECT ename,
       BAR_CHART(sal/50, 33, 0, 10, '🟢') ||
       BAR_CHART(sal/50, 66, 34, 10, '🟡') ||
       BAR_CHART(sal/50, 100, 67, 10, '🔴') as BARRA
FROM emp;
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjIzy2Sq482foNMgPNCi1kUSAM-J9telhuk9nU-THuSdAq3jOv8iyIAj2VoQH-TEpb4f1d4rTRcadVvjD4t8sQZ-SROrFgNdIjZ0CLloU-t6sP5zmA0LE4dP4AwUNMk_OBednvFFEMUmHP2sOTMTHCj7hu14mqX2A8YvdOzWf3IBY8otyDLZ03FJNf3NMod/w665-h362/image.png)

Este exemplo concatena três barras. Cada barra usa um intervalo e símbolo diferentes para representar uma parte da escala de 0 a 100.

Especificando um Intervalo e Largura

Por exemplo, a seguinte declaração exibe o salário de cada funcionário com uma barra de 20 caracteres:

```
SELECT ename, sal,
       BAR_CHART(sal, 10000, 0, 20, '#') AS salary_chart
FROM emp
ORDER BY sal;
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEika2eXaySYffEkyI8fU9g1Rn1B9_LV4DrO07-SLxQUI2EONhY6zAL8J0F3Jnn8bxxOLWih9tMvyz0KHaT8oMHWD9UYKh2c-mXgYB7ltAvaPHqLl0SNc6zzGf1LaeUAavIfa_-n_d-tGx31yIgXhYfhDqE571Kfu_FL8GXy8J-6Qu1KUIQJdtQJ-7-QQ7HL/w666-h501/image.png)

Este exemplo usa um intervalo de 0 a 10000 e usa '#' para desenhar a barra.

Usando a Cláusula ORDER BY

Você pode usar BAR_CHART em uma cláusula ORDER BY. Por exemplo:

```
SELECT ename,
       BAR_CHART(sal/50, 100, 0, 20, '|')
FROM emp
ORDER BY 2;
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi5l4iASi3nbyTZxXe6-FELlyb9zldZDinYuBpOZ2ilVq_0SV4ExlN6N9r7tLO0srPtkeM2AEV930yWfA7hyphenhyphenyMTeW8r_qCO1DquK2ycJ1NUwkamv0OuVwbgyI5i4UjQbCco904Io4Mh76uKVS_DmvndyN3X1BGlJbW-ihYGymtUBBRxflAzBXhzUyyq_kir/w665-h449/image.png)

Este exemplo usa ORDER BY 2 para se referir à expressão do gráfico na segunda posição da lista de seleção. O Oracle ordena as linhas pelo valor de entrada em vez de comparar as strings do gráfico geradas. Portanto, esta instrução é efetivamente ordenada por sal.

*OBS: Essa é uma das novas Features do 26i, passar apenas a posição de um campo onde temos funções de agregação não era possível em blocos PLSQL, agora no 26i virou realidade e isso fica para um próximo post.*

Usando a Cláusula GROUP BY

Você pode usar BAR_CHART em uma cláusula GROUP BY. Por exemplo:

```
SELECT COUNT(1),
       BAR_CHART(sal/50, 100, 0, 4, '|')
FROM emp
GROUP BY BAR_CHART(sal/50, 100, 0, 4, '|');
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh3TDOcuXQA8-2Bjo-1PmF0ZcEM9m_k9i87bhNhVZNFrmjEraniWhl2lW0iIE3bEV9kHFYwEkyHAFlKrcPl-MQZ9CfVXLUcMJpVJjDvavkCM4wv2dUFsoSE_rOJAY_Hk0xCXI53EpPw47VUnHMvxOwTMYhzWSwBElvg13X-ro52qjsXbjhm7yNx3xH0u-lf/w666-h487/image.png)

Este exemplo agrupa linhas que produzem o mesmo código de barras de quatro caracteres. Diferentes valores de entrada podem gerar o mesmo código, então essas linhas são colocadas no mesmo grupo.

Agora Vamos a uma aplicação real da Função BAR_CHART em uma query de ASM onde temos valores e porcentagens de consumo

```
set lines 9999
set pages 9999
COL NAME HEADING "Disksgroup"
COL TYPE HEADING "Redundancy"
COL total_mb HEADING "Total MB" FORMAT 999,999,999,999  
COL free_mb  HEADING "Free MB"  FORMAT 999,999,999,999 
COL required_mirror_free_mb  HEADING "Required MB"  FORMAT 999,999,999,999 
COL usable_file_mb  HEADING "Usable MB"  FORMAT 999,999,999,999
COL PERCFREE HEADING "Free %"   FORMAT 999.99 
COL OFFLINE_DISKS HEADING "Offline Disks "  FORMAT 999
COL  BAR HEADING "Barra Free" FORMAT a10

select * ,
        BAR_CHART(PERCFREE, 100, 0, 10, '|') as BAR
        from (
                SELECT group_number, 
                       NAME, 
                       TYPE,
                       REDUN_COPIES, 
                       TOTAL_MB, 
                       FREE_MB,
                       required_mirror_free_mb, 
                       usable_file_mb, 
                       OFFLINE_DISKS, 
                       ROUND(FREE_MB/TOTAL_MB*100,2) AS PERCFREE
FROM (
SELECT group_number, 
       name, 
       type,
       DECODE(TYPE,'HIGH',3,'NORMAL',2,1) AS REDUN_COPIES,  
       TOTAL_MB / DECODE(TYPE,'HIGH',3,'NORMAL',2,1) AS TOTAL_MB, 
       free_mb / DECODE(TYPE,'HIGH',3,'NORMAL',2,1) AS free_mb,
       required_mirror_free_mb, 
       usable_file_mb, 
       OFFLINE_DISKS 
FROM v$asm_diskgroup 
ORDER BY name)
)
Order by 2 desc;
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgg5J1zGC9gWahTBTytKzT6PvGQQbehlXvld7eAVMVraZke-TqPRp5Z_wrAQ0bUoWsR2BtJClDidSjDkBEEhB9rkHfgPmwaXWwZ3_EgcpheWfIGfV_8PtsEEiqJDRup4VEZzn-Yz7pSR3ozg5hqTXa84MhGh2CRkt3Yk8LDa1BXUtmcfVCLrLmcee_dM7Qr/w666-h116/image.png)

Agora uma query de Tablespace onde usamos várias funções como RPAD, LPAD, CEIL, DECODE e que com apenas o BAR_CHART tornamos mais user friendly o código:

```
-- ##############################################################################################################
--                                                                                                             --
-- File Name     : consumo_tbs_new.sql                                                                         --
-- Description   : Displays info tablaspaces.                                                                  --
-- Comments      : N/A                                                                                         --
-- Requirements  : Access to the DBA views, This query user the dba_tablespace_usage_metrics                   --
-- Call Syntax   : @consumo_tbs_new                                                                            --
-- Last Modified : 03/07/2026  - V1 - Adicao dba_tablespace_usage_metrics fo metrics allign whit ASM metrics   --
-- Author        : Pedro Vido - https://pedrovidodba.blogspot.com                                              --
--                                                                                                             --
-- ##############################################################################################################

/*
Descricao da consulta:

Baseando os resultados da consulta apenas pelos views dba_data_files, dba_free_space,dba_tablespaces e dba_tmp_tablespaces
Temos o consumo das tablespaces e seus datafiles com os valores que foram alocados e isso nao reflete se o valor alocado pode ser comportado pelo espaco disponivel para alocacao no ASM.

Dessa forma, usando a view DBA_TABLESPACE_USAGE_METRICS que foi recentemente introduzida nas novas versoes do Oracle podemos avaliar se o valor alocado no maxsize pode de fato ser alocado dentro do ASM.

--=============================================================
-- Descicao dos campos da view - dba_tablespace_usage_metrics
--=============================================================

TABLESPACE_SIZE: 
Se o tablespace contiver algum arquivo de dados com autoextensão ativada, 
esta coluna mostra o tamanho máximo ao qual o tablespace pode crescer. 
O espaço livre de armazenamento subjacente, como o Oracle ASM ou o armazenamento do sistema de arquivos, é levado em consideração ao calcular esse valor. 
Em um CDB, se o valor da propriedade MAX_PDB_STORAGE da visão CDB_PROPERTIES for diferente de zero, esse valor também é considerado.

Por exemplo:
1 - Se um tablespace tem um tamanho atual de 5 GB, o tamanho máximo combinado de seus datafiles é de 32 GB e o armazenamento subjacente tem 20 GB de espaço livre, então esta coluna terá um valor de aproximadamente 25 GB.
2 - Se um tablespace tem um tamanho atual de 10 GB, o tamanho máximo combinado de seus datafiles é de 20 GB e o armazenamento subjacente tem 25 GB de espaço livre, então esta coluna terá um valor de aproximadamente 20 GB.
3 - Se um tablespace tem um tamanho atual de 15 GB, o tamanho máximo combinado de seus datafiles é de 32 GB, seu armazenamento subjacente tem 90 GB de espaço livre, o tamanho atual do PDB é de 40 GB, e MAX_PDB_STORAGE é 50 GB, 
então esta coluna terá um valor de aproximadamente 25 GB.

USED_PERCENT:
Porcentagem do espaço usado, em função do tamanho máximo possível do tablespace


*/


set linesize 200 
set pages 9999
set feedback off;
set heading off;
select '-----------------------------------------------------------------------------------------------------------------------------------------------------------------------' FROM dual;
select 'CONSUMO TABLESPACES : DATA --> '||TO_CHAR(SYSDATE,'DD/MM/RRRR HH24:MI:SS') 																				   FROM dual;
select 'AMBIENTE --> '||instance_name||' - '||host_name||' - '||status||' - '||VERSION								 FROM v$instance;
select '-----------------------------------------------------------------------------------------------------------------------------------------------------------------------' FROM dual;
set feedback ON;
set heading ON;
PROMPT
PROMPT

SET SQLFORMAT
COLUMN tablespace_name     FORMAT a25            HEADING "Tablespace Name"                  
COLUMN file_count          FORMAT a15            HEADING "Quantidade|Datafiles"            
COLUMN used_percent        FORMAT a10            HEADING "Used %"                                      
COLUMN total_gb            FORMAT 999,999.99     HEADING "Total Em GB|With Maxsize"            
COLUMN used_gb             FORMAT 999,999.99     HEADING "Used Em GB"                          
COLUMN free_gb             FORMAT 999,999.99     HEADING "Free Em GB"                          
COLUMN max_gb              FORMAT 999,999.99     HEADING "Maxsize Em GB"                       
COLUMN status              FORMAT a10             HEADING "Status"                            
COLUMN AUTOEXTENSIBLE      FORMAT a10            HEADING "Auto|Extensible"                     
COLUMN bigfile             FORMAT a10            HEADING "Is|BigFile ?"                        
COLUMN df_graph            FORMAT a20            HEADING "Graphic % of|Maximum Utilization"  
COLUMN df_graph_bar        FORMAT a20            HEADING "Bar % of|Maximum Utilization" 

COLUMN maxsize_togrowth_gb FORMAT a20            HEADING "Aloccate to Growth"                
--COLUMN extent_management                                                            FORMAT a20 
--COLUMN segment_space_management                                                     FORMAT a20


set verify off

WITH ts_data AS (
    SELECT 
        tablespace_name,
        SUM(bytes) AS total_bytes,
        COUNT(*) AS file_count,
        SUM(decode(sign(maxbytes - bytes), -1, bytes, maxbytes)) tbs_maxsize
        /*, AUTOEXTENSIBLE*/
    from ( select /*+ RULE */ nvl(bytes, 0) bytes, nvl(maxbytes, 0) maxbytes, tablespace_name /*, AUTOEXTENSIBLE*/           
	       from dba_data_files
           union all
           select /*+ RULE */ nvl(bytes, 0) bytes, nvl(maxbytes, 0) maxbytes, tablespace_name /*, AUTOEXTENSIBLE*/
           from dba_temp_files
         )
    GROUP BY tablespace_name /*,AUTOEXTENSIBLE*/
),
ts_usage AS (
    SELECT /*+ MATERIALIZE */
        d.tablespace_name,
        d.bigfile,
        u.used_percent,
        (u.tablespace_size * t.block_size) AS total_bytes,
        (u.used_space * t.block_size) AS used_bytes,
        ((u.tablespace_size - u.used_space) * t.block_size) AS free_bytes
    FROM dba_tablespace_usage_metrics u
         JOIN dba_tablespaces t ON u.tablespace_name = t.tablespace_name
         JOIN dba_tablespaces d ON d.tablespace_name = t.tablespace_name
),
ts_free AS (
    SELECT /*+ MATERIALIZE */ tablespace_name, NVL(SUM(bytes),0) AS free_bytes
    FROM dba_free_space
    GROUP BY tablespace_name
    UNION ALL
    SELECT tablespace_name, free_space free_bytes 
    FROM dba_temp_free_space	
),
ts_final AS (
    SELECT /*+ MATERIALIZE */
        d.tablespace_name,
--        a.AUTOEXTENSIBLE,
        d.bigfile,
        a.file_count,
        NVL(u.used_percent, 0) AS used_percent,
        NVL(d.status, 'UNKNOWN') AS status,
       -- d.extent_management,
        --d.segment_space_management,
        NVL(u.total_bytes, a.total_bytes) AS total_bytes,
        NVL(u.used_bytes, (a.total_bytes - f.free_bytes)) AS used_bytes,
        NVL(f.free_bytes, 0) AS free_bytes,
        NVL(a.tbs_maxsize, 0) AS tbs_maxsize,
	    NVL(a.tbs_maxsize, 0) - a.total_bytes + NVL(f.free_bytes,0) as to_growth
    FROM dba_tablespaces d
    LEFT JOIN ts_data a ON d.tablespace_name = a.tablespace_name
    LEFT JOIN ts_free f ON d.tablespace_name = f.tablespace_name
    LEFT JOIN ts_usage u ON d.tablespace_name = u.tablespace_name
    --WHERE d.tablespace_name LIKE UPPER('&&ts')
)
SELECT 
    tablespace_name,
--    CASE autoextensible WHEN 'YES' 
--       THEN 'YES' 
--       ELSE 'NO'
--       end as autoextensible,
    bigfile,
    file_count,
    ROUND(total_bytes/1024/1024/1024,2) AS total_gb,
    ROUND(used_bytes/1024/1024/1024,2) AS used_gb,
    ROUND(free_bytes/1024/1024/1024,2) AS free_gb,
    ROUND(tbs_maxsize/1024/1024/1024,2) AS max_gb,
	ROUND(to_growth/1024/1024/1024,2) AS maxsize_togrowth_gb,
    status,
    --extent_management,
    --segment_space_management,
    TO_CHAR(used_percent, '990.99') || '%' AS used_percent,
    --RPAD('X', ROUND(used_percent / 10), 'X') AS usage_bar
    '[' || RPAD (LPAD('#',CEIL(17 * DECODE(used_percent,0,0.1,used_percent) / 100),'#'),17,' ') || ']' df_graph,
    BAR_CHART(used_percent,100,0,10,'|') as df_graph_bar
FROM ts_final
ORDER BY used_percent DESC;
set lines 9999 pages 9999
```

Em Rosa temos uma maneira de montar a barra de consumo com RPAD, LPAD, DECODE e CEIL, Em Verde temos a nova Função BAR_CHART

Conclusão:

- Aplicações da nova Função BAR_CHART
- Aplicações reais do BAR_CHART em queries legado

Referências:

- [BAR_CHART Function](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/bar_chart-operator.html#GUID-99FC69F0-AC5E-42E5-8EAB-84A9AFA76278__GUID-82C9A335-969E-4A96-A110-35D86AC2F820)

Por hoje é isso pessoal, espero que esse conteúdo ajude de alguma forma e caso tenham alguma dúvida podem deixar aqui nos comentários ou me mandar via E-mail com Título da postagem, meu E-mail para envio de dúvidas e sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!!
