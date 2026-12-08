---
title: Oracle Database - Alter Table Move
date: 2026-11-16
tech: Oracle
topic: Administração
summary: Essas operações podem ser tanto Online, quanto Offline, isso vai depender da criticidade dos objetos envolvidos e da janela de manutenção disponível para a atividade.
---

Olá pessoal, hoje vou mostrar como realizar operações de move com o comando "ALTER TABLE MOVE".

Essas operações podem ser tanto Online, quanto Offline, isso vai depender da criticidade dos objetos envolvidos e da janela de manutenção disponível para a atividade.

O move pode ser necessário em ambientes legado onde atingimos o limite de dbfiles que podem ser criados para um tablespace que no caso o limite é 1023 Dbfiles, a solução mais viável é criar um tablespace BIGFILE e mover as tabelas menos críticas primeiro via MOVE e avaliar os demais casos, para migrar todos os objetos e evitar indisponibilidade por falta de espaço. Que foi o meu caso! Na empresa em que trabalho atingimos o limite de DBfiles da tablespace e iniciamos esse processo de MOVE ONLINE para as tabelas, indexes e LOBs menores com janela programada, em um momento de menos utilização do Banco de dados.

E como era apenas com o ALTER TABLE MOVE sem Online?

Realizando a operação da maneira tradicional até o Oracle 12.1, era necessário mover a tabela levando em consideração que os objetos ficariam indisponíveis para operações DML e DDL e após a atividade os Indexes deveriam ser reconstruídos ou então no mesmo comando de MOVE adicionar o Rebuild dos Indexes, abaixo um exemplo desse processo completo

```
-- MOVE OFFLINE - Sem Indexes

ALTER TABLE dbtst.dept MOVE TABLESPACE DATA_TST;

-- REBUILD MANUAL DOS INDEXES

ALTER INDEX DBTST.SYS_C008497 REBUILD ONLINE;
ALTER INDEX DBTST.IDX_DNAME REBUILD ONLINE;

-- MOVE OFFLINE - Com Indexes

ALTER TABLE dbtst.dept MOVE TABLESPACE DATA_TST UPDATE INDEXES;

-- Checagem dos indexes

col owner for a10
col index_name for a15
col status for a10
col table_name for a10
col TABLESPACE_NAME for a10
select owner, index_name, table_name, TABLESPACE_NAME, status from dba_indexes where table_name = 'DEPT';
```

Para o nosso teste de MOVE ONLINE vamos seguir os passos abaixo:

Vamos criar o user DBTST e vamos criar a tabela DEPT e adicionar 10 mil registros a ela:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEijaghpHI5iomPglmD3V5RLk42k0sEpQCEUenjvB6YIA2pIgSipukUMwcBrzdYZsNdfdQ2MGuSKYODX5ZL8MAMi8maXhctU1yQcDvRSGoTJ9Js70riFCAXp5iodfHN72YGNsYdn2PVzXluI5a_iwhxdnE_X9P9eXG-UP9Ve4YynOQKGHnI1Fzs-U-FQISNi/w666-h79/image.png)

Vamos agora criar as nossas Tablespaces a qual vamos fazer o move da tabela de uma para a outra:

- Tablespace DATA com 1G
- Tablespace DATA_TST com 1G

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjbV-Ns3w7n-23HoVLzA_7WbmlaFbHxdLkhfAFyHu0Kg0cGwjt1Z6d5Q9x8vPb4nL3NdcGvpXNawq06Sdb6XH9rVIA-sQ7Cq23FlTx2FhbflutHZRYm8FZCEj5oQzltOGIXU4pNYnXU8lOdgraurzOm37DT6kamtoAdK-3SljbE18CeZ5U7gV7Iima40VLJ/w667-h288/image.png)

Agora vamos validar a nossa tablespace padrão para o nosso user e alterar para que ele use apenas a DATA.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEihbhGwMRDtJj-PDPKxj61ymj984PoVJE1dA3OLHJ5wj4Wsei1VpqgyhiwZywrp4fuXVup-b4jTdjcDxnWy3GcqrkjKiuKlo1t4UjSuXhIAENHFHUXO1Iyegp94W9hWhmWEVJqApKpCR7CGhg6WcsCdDPI3qytMQOh74t6KWAbmEeuMVkNWTTh75ZIletVr/w664-h224/image.png)

Agora para criar a nossa tabela DEPT, precisamos dar quotas para o nosso user na tablespace antes.

A quota é importante pois aqui podemos limitar a quantidade de espaço que o nosso user vai poder alocar dentro da tablespace.

Aqui eu optei pelo parâmetro "Unlimited" por se tratar de um ambiente de testes onde não teremos impacto se a mesma esgotar.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgFeY6OOuQfjNaf_iO4MGsJkvjOHm9-KSP2LWGQMuvSZwwEi5yBZVMvDHqB_3BM-UgPj7wyErcjDIbEwpjoSpZ2pgBEmEdZONGeK0kEeqrhdmRXbeFMJFkdCazJCmXABQYJKoHq81Hs9zH9qq6h-Q4M35DWYI5X4vPHZJjkYbnWG3YGLKzBvWxDo0-bfA9J/w662-h93/image.png)

Devemos também liberar a quota para o user na tablespace destino a qual vamos fazer o move - DATA_TST.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjOTODXL-K9LTULBCqKWXUq1mvOqO-ZNdhoBynfXVcBZdkbqKKFr1bftEA5B5XwsypwZKfELXwkj5VqHGgMF2c1HzLJuEljYAwiPCFb0iH_uLdaMS5S9F9tcMAqKpvr8ngDstswW76L8hjdu2Q16GPP5TCkl4U19CUCZtAuKgPtcX8r91JwtqUQgd6oMkCJ/w665-h83/image.png)

Agora vamos criar nossa tabela, um index e inserir alguns registros:

```
-- Create DEPT table
CREATE TABLE dbtst.dept (
deptno NUMBER(10,0) PRIMARY KEY,
dname VARCHAR2(14),
loc VARCHAR2(13)
);


-- Bloco PL/SQL para inserir registros usando FOR
DECLARE
    vQtd NUMBER := 10000; -- quantidade de registros a inserir
BEGIN
    FOR i IN 1..vQtd LOOP
        INSERT INTO dbtst.dept (deptno, dname, loc)
        VALUES (i, 'ACCOUNTING','NEW YORK' || i);
    END LOOP;

    COMMIT; -- confirma as inserções
EXCEPTION
    WHEN OTHERS THEN
        ROLLBACK; -- desfaz caso haja erro
        DBMS_OUTPUT.PUT_LINE('Erro: ' || SQLERRM);
END;
/

-- Create index 

CREATE INDEX dbtst.idx_dname
ON dbtst.dept(dname);
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjS-yBSE95eM516BBkPG98bsqGaQT_BsUgCiGBW5-R9e7FxOkDBBkJtOpDwR7H3qG9Prw5qkhtfOLw1IabE44N0xoGVeGCAotC_cPB7QDmODs6ng15LZSzpFSFaGh3VO3fPescoLN9noLnUQcG3aYUH2DvP_NKgVDDnybzOigQbhXg5bRBsM0lXeT5nAE-b/w661-h512/image.png)

Agora podemos validar nossos objetos criados:

Tabela:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjUktnZb_-hnMgfWwxmr2Cw37_p_A6FoZ-r-6V2v4A6Hq-EdfUPcEBb2NIZ60K44CjLkvNA2XXaLNljAbeGe5YqXNfLp6G5Yb29aaUR8-NMClDEDbmt-h4oVZZmanjOpsT1_9Ha6gAnoU9uX_BOZKcfYfpro4cmU4ZJfR8K9aadH9DK55z8Y6eNhZlP8WC0/w652-h98/image.png)

Index:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiPl7lZ3sCcYlagAEZcrc6Xcu3y4BUTiqzc7l5QkSePqgMoVJRWXgjQTGd50-g8dlAxhKWL5CsnbF07aSVD_RHijqNd7E5YMbzKR0IV2VKN4iu2lRYTOxy92Pxygycb3YYE3votI2_r6glwlNO4iv34BsaMagBGusEKOBW13rqSVigwNb3XdyXL59rcIjlV/w655-h131/image.png)

Agora vamos realizar o processo de MOVE:

```
ALTER TABLE dbtst.dept MOVE ONLINE TABLESPACE DATA_TST;
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhMg8hYaLq-hFGln5dbrbfCbfT85RfZcIIHNnXegbVCClX7UgUUHiKPS-QANhPZOw0KD27UkT4mqcYzRtPQYfqn3OBWptqmXvjBlDjGfspbvUkin31OBqcGn3EAZ4V67hIXjKUYR_D-JVPbQ_lFwOx36sF2Z-ZarCSIsuvrglhRmXrBkmD6yNo4t4qHrSBs/w649-h112/image.png)

Validando os objetos após o MOVE:

Tabela:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhmHSXki9qoyyqCaWMqIZ_FcLKPPRRnf93VywSNN_iOxOdnyRUzNN2WYT7Ai5Kuh8yNmMjndSM5DVdEhJjJTzgpGNFLFNKM9uXe-vjqLZoepOyJfyiWBZ9sTDfBrcp59J4CQT-HDKfQ0787lQKV5NQfrA1EsOoS4ASMx_KanXh7p7iqaAu-9xyTjb8hCbWa/w648-h103/image.png)

Aqui podemos ver que nossa tabela foi movida com sucesso para a tablespace DATA_TST e está válida como esperado.

Index:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiy3XUkXAEBAPuEEPOTEny1jMFU_zVq3BV9M5FRlmYaDx_VxdkfCbYBoiaaAxiChnNv5sy7r-NqOvl2qVYP4WrmKTR_XXhyphenhyphenjfyNrE63WyLBoT1MWiCTGic5Y4Y3f2pvqufrfDKVLvP1hprSTB7CbVlL-1Knl8y4OJCFOXEqIW9mBi4bvDkMJ0gc1FFj8Kll/w650-h102/image.png)

Aqui podemos ver que o status dos indexes está válido, ou seja, o processo não tocou nos indexes, apenas apontou para o novo local da tabela, mas os mesmos ainda continuam na Tablespace antiga, isso faz com que operações DML funcionem normalmente no ambiente ao mesmo tempo em que a operação de move está executando. Mas eu preciso agora mover os indexes ? Sim e Não. Se você está organizando o seu ambiente e vai criar um tablespace para indexes você pode mover para outra tablespace, mas se isso vai ser feito em ondas e os indexes são muito grandes e a atividade precisa ser planejada, os indexes não precisam ser movidos imediatamente após o move da tabela.

Para efeito de teste vou mostrar como realizar o move dos indexes:

```
ALTER INDEX DBTST.SYS_C008497 REBUILD TABLESPACE DATA_TST ONLINE;
ALTER INDEX DBTST.IDX_DNAME REBUILD TABLESPACE DATA_TST ONLINE;
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhdLXEYUfzGsut_FFukXI_mnsQ0gY7Ngqphhvlzw1jpUcTzUlYPYq-GwXv6tMmJKtNmmEG_S2rEIz6vy9zzuTB77FajPXpiTBNhLrMAM-s1FTxwIIW8Gea-ZOuYJIkWKuvC6jAt_RXfhxNvn9jkFf5zddn_k3h21sGve4BQGQ4Io_fJqJm9Mz8v55TpFWdn/w649-h282/image.png)

Podemos também fazer o uso do parallel no move online caso seja necessário, adicionando a cláusula "parallel <Qtde>" ao final do comando:

```
ALTER TABLE dbtst.dept MOVE ONLINE TABLESPACE DATA_TST PARALLEL 2;
ALTER INDEX DBTST.SYS_C008497 REBUILD TABLESPACE DATA_TST ONLINE PARALLEL 2;
ALTER INDEX DBTST.IDX_DNAME REBUILD TABLESPACE DATA_TST ONLINE PARALLEL 2;
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgn6yKqnbRpwMlMkx0w8xZ1NlwGZBQOjIF-J5HkY393x6vQyq4zlJVQqZ5gGH_lDMxYUpTH4u8CuF8uyTBmDVJaXqTPNNYggW1bcrkgVpCWfju1EYZFSlZrkDcO36a0a3xGBvl8HLrKPNBHg7yNDp_i5cxF97VjL7WrOUYKjpYEh9caauXUaBobQL7HIBYT/w652-h253/image.png)

Considerações finais:

O recurso ALTER TABLE ... MOVE do Oracle Database é uma alternativa eficiente para reorganização física de tabelas, migração entre tablespaces e aplicação de novos atributos de armazenamento, contribuindo para uma administração mais flexível do ambiente. Entretanto, seu uso em produção exige planejamento cuidadoso. A documentação oficial da Oracle destaca que a operação envolve a criação de um novo segmento para a tabela e pode demandar espaço adicional durante a execução, além de possuir requisitos específicos de privilégios e quota no tablespace de destino. Dependendo da versão do banco de dados e das opções utilizadas, é necessário avaliar o impacto sobre índices, objetos dependentes, janelas de manutenção e disponibilidade da aplicação. Por esse motivo, recomenda-se validar previamente os requisitos da operação, testar o procedimento em ambiente homologado e analisar cuidadosamente o volume de dados, o tempo de execução e os efeitos sobre objetos relacionados antes de executar o comando em sistemas críticos. Dessa forma, o ALTER TABLE MOVE deve ser encarado como uma ferramenta poderosa de administração e otimização de armazenamento, mas que requer governança, monitoramento e avaliação criteriosa dos riscos para garantir uma execução segura e previsível em ambientes produtivos.

Restrições:

Existem algumas restrições associadas à movimentação online de tabelas descritas aqui.

- Não pode ser combinado com nenhuma outra cláusula.
- Não pode ser usado em uma tabela organizada por índice particionada ou em tabelas organizadas por índice que tenham uma coluna definida como LOB, VARRAY, tipo fornecido pelo Oracle ou tipo de objeto definido pelo usuário. Para mover esses objetos, recomendo o MOVE tradicional.
- Não pode ser usado se houver um índice de domínio na tabela.
- DML paralelo e inserções em caminho direto não são suportados em um objeto com uma movimentação online em andamento.
- Necessário estar pelo menos na versão 12.2 para fazer o uso do MOVE ONLINE.

Tópicos Abordados:

- Realizando Operações ALTER TABLE MOVE ONLINE em tabelas
- Realizando Operações ALTER TABLE MOVE ONLINE em Indexes
- Explicação de Como são feitas operações de ALTER TABLE MOVE (OFFLINE)
- Liberação de Quotas em Tablespaces
- Criação de Usuários

Referências:

- [Online Move of a Table in Oracle Database 12c Release 2 (12.2) - ORACLE-BASE](https://oracle-base.com/articles/12c/online-move-table-12cr2)
- [How "ONLINE" is an "alter table move ONLINE" in 12.2 and bey... - Ask TOM](https://asktom.oracle.com/ords/f?p=100:11:::::P11_QUESTION_ID:9542632500346189789)

Por hoje é isso pessoal, espero que esse conteúdo ajude de alguma forma e caso tenham alguma dúvida podem deixar aqui nos comentários ou me mandar via E-mail com Título da postagem, meu E-mail para envio de dúvidas e sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!!
