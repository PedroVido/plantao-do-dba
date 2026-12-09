---
title: "Oracle Cloud: importando dados no Autonomous Database a partir do Object Storage com API Keys"
date: 2026-12-09
tech: Oracle
topic: Cloud
summary: "Como importar uma tabela para um Autonomous Database a partir de um dump no Object Storage, usando API Keys, impdp e remap_table, com as URIs objectstorage e swiftobjectstorage."
---

Olá, hoje vou mostrar como realizar operações de import em um banco de dados Autonomous a partir de um Bucket no Object Store na OCI, fazendo uso de API Keys.

Para isso, a geração da API Key já deve ter sido configurada, junto com o acesso ao ADB usando a wallet, que mostrei como fazer no post anterior:

Link do post: [Oracle Cloud: exportando dados do Autonomous Database para o Object Storage com API Keys](#post-oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys)

No post anterior mostrei como exportar uma tabela de um ADB para o Object Store. Agora vamos importar a tabela usando o arquivo de export gerado.

## Pré-requisitos

Recapitulando o que foi feito no export, temos como premissa:

- A API Key gerada no Console da OCI
- A criação da credencial via `dbms_cloud.create_credential`
- O dump do objeto dentro do Bucket no Object Store

Com todas as informações acima, vamos realizar o import da tabela `t1` para o ambiente usando `remap_table=testuser.t1:t1_copy`. A sintaxe do `remap_table` é:

```
remap_table=<schema.objeto_origem>:<objeto_destino>
```

## 1. Import usando a URI "objectstorage"

```
impdp admin/MyPassword123@adb1_high \
directory=data_pump_dir \
tables=testuser.t1 \
remap_table=testuser.t1:t1_copy \
credential=obj_store_cred_teste \
dumpfile=https://objectstorage.sa-saopaulo-1.oraclecloud.com/n/grakl8yi5ivn/b/bucket-export/o/t1_1.dmp
```

![Execução do impdp com a URI objectstorage](assets/posts/oracle-cloud-importando-dados-no-autonomous-database-a-partir-do-object-storage-com-api-keys-01.png)

**Validando a tabela criada dentro do banco de dados:**

![Consulta ao dba_objects mostrando a tabela T1_COPY](assets/posts/oracle-cloud-importando-dados-no-autonomous-database-a-partir-do-object-storage-com-api-keys-02.png)

## 2. Import usando a URI "swiftobjectstorage"

```
impdp admin/MyPassword123@adb1_high \
directory=data_pump_dir \
tables=testuser.t1 \
remap_table=testuser.t1:t1_copy_1 \
credential=obj_store_cred_teste \
dumpfile=https://swiftobjectstorage.sa-saopaulo-1.oraclecloud.com/v1/grakl8yi5ivn/bucket-export/t1.dmp
```

![Execução do impdp com a URI swiftobjectstorage](assets/posts/oracle-cloud-importando-dados-no-autonomous-database-a-partir-do-object-storage-com-api-keys-03.png)

**Validando a tabela criada dentro do banco de dados:**

![Consulta ao dba_objects mostrando a tabela T1_COPY_1](assets/posts/oracle-cloud-importando-dados-no-autonomous-database-a-partir-do-object-storage-com-api-keys-04.png)

## Conclusão

Neste post vimos:

- Como criar API Keys
- Como executar import operations em um ADB
- Como usar `remap_table` em operações de `impdp`

## Referências

- [Oracle Cloud : Autonomous Database (ADW or ATP) - Export Data to an Object Store (expdp) - ORACLE-BASE](https://oracle-base.com/articles/21c/oracle-cloud-autonomous-data-warehouse-export-data-to-object-store-expdp)
- [Oracle Cloud : Autonomous Transaction Processing (ATP) - Create Service - ORACLE-BASE](https://oracle-base.com/articles/vm/oracle-cloud-autonomous-transaction-processing-atp-create-service#connecting-to-the-atp-service)
- [DBMS_CLOUD Package (on-prem) and Auth Tokens | The ORACLE-BASE Blog](https://oracle-base.com/blog/2025/01/31/dbms_cloud-package-on-prem-and-auth-tokens/)
- [Manage User Roles and Privileges on Autonomous AI Database](https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/manage-users-privileges.html#GUID-6B4C50AA-1286-4832-99BA-BE12440A49D8)

Por hoje é isso, pessoal. Espero que esse conteúdo ajude de alguma forma. Caso tenham alguma dúvida, podem me mandar um e-mail com o título da postagem, assim como sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!
