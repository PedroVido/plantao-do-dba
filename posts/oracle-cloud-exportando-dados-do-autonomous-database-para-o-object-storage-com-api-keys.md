---
title: "Oracle Cloud: exportando dados do Autonomous Database para o Object Storage com API Keys"
date: 2026-12-04
tech: Oracle
topic: Cloud
summary: "Passo a passo para exportar dados de um Autonomous Database para um bucket do Object Storage na OCI usando API Keys, com compartment, domínio, grupo e policies de acesso mínimo."
---

Olá, hoje vou mostrar como realizar operações de export em um banco de dados Autonomous para um Bucket no Object Store na OCI, fazendo uso de API Keys.

## Passo 1: acesso ao banco via SQL*Plus

Para realizar a operação de export é necessário ter um banco Autonomous provisionado na OCI, realizar o download da wallet e configurar o acesso via sqlplus.

Abaixo demonstro como realizar o download da wallet, o download do Instant Client e a configuração do acesso.

### 1.1 Download do Instant Client

- https://www.oracle.com/database/technologies/instant-client/winx64-64-downloads.html

> OBS: faça o download dos pacotes Basic Package, SQL*Plus Package e Tools Package caso queira apenas as ferramentas necessárias para realizar o procedimento. Em ambientes Linux tudo isso geralmente já está dentro da VM, mas para o lab será necessário o download. Extraia tudo na mesma pasta e configure a variável de ambiente PATH do Windows apontando também para o local da pasta criada.

Faça o download da Wallet na configuração do ADB:

![Download da wallet na configuração do ADB](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-01.png)

Será necessário configurar uma senha para encriptar a wallet. Guarde-a bem!

### 1.2 Configuração do SQL*Plus

Para uso no SQL*Plus será necessário extrair o arquivo zip para uma pasta, copiar o arquivo `tnsnames.ora` para dentro da pasta `network/admin` criada pelo Instant Client e criar o arquivo `sqlnet.ora` no mesmo diretório, apontando para a pasta da wallet descompactada.

Conteúdo do `sqlnet.ora`:

```
WALLET_LOCATION = (SOURCE = (METHOD = file) (METHOD_DATA = (DIRECTORY="/tmp/atp_wallet")))
SSL_SERVER_DN_MATCH=yes
```

**Resumindo para Windows:**

- Descompacte os pacotes do Instant Client em uma única pasta.
- Configure a variável PATH do Windows adicionando o caminho dessa pasta.
- Descompacte a wallet em uma nova pasta.
- Copie o arquivo `tnsnames.ora` de dentro da wallet para dentro da pasta `network/admin` da pasta do Instant Client.
- Crie o arquivo `sqlnet.ora` dentro de `network/admin` com a informação acima, apontando para o caminho da wallet descompactada.
- Reinicie o computador caso as variáveis não sejam reconhecidas.
- Teste a conexão com o comando abaixo, alterando o TNS usado de acordo com os dados do seu `tnsnames.ora`:

```
sqlplus admin@adb1_high
```

**Resumindo para Linux:**

- Crie a pasta da wallet, baixe o zip das credenciais, coloque-o nela e descompacte:

```
mkdir -p /tmp/atp_wallet
cd /tmp/atp_wallet
unzip Wallet_obatp.zip
```

- Edite o `sqlnet.ora`, especificando o lugar correto da wallet:

```
cat > sqlnet.ora <<EOF
WALLET_LOCATION = (SOURCE = (METHOD = file) (METHOD_DATA = (DIRECTORY="/tmp/atp_wallet")))
SSL_SERVER_DN_MATCH=yes
EOF
```

- Configure o `TNS_ADMIN` se não estiver usando o caminho padrão, como abaixo:

```
export TNS_ADMIN=/tmp/atp_wallet
```

- Teste o acesso:

```
sqlplus my_user/MyPassword123@obatp_high
```

## Passo 2: arquitetura de acesso na OCI

Com o acesso configurado, vamos criar a nossa arquitetura, composta por:

1. Compartment
2. Bucket no Object Store
3. Domínio e usuário atribuído ao domínio
4. Grupo ao qual será atribuído o usuário
5. Políticas para o grupo, para uso apenas do Object Store e seus buckets
6. Geração de API Key
7. Export via sqlplus

Com os passos acima temos uma arquitetura segregada, similar aos ambientes produtivos, com grupos de políticas de acesso bem definidas e usuários com funções limitadas, visando a segurança e a integridade do ambiente.

### 1. Compartments

Para criar o compartment, acesse "Identity & Security" -> Compartment -> Create Compartment:

![Menu Identity & Security, opção Compartment](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-02.png)

![Tela de criação do compartment](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-03.png)

Informe o nome do compartment (no meu caso "Comp_TESTE"), uma descrição e se ele ficará abaixo de algum outro já criado ou abaixo do root. No meu caso criei abaixo do root compartment.

### 2. Bucket no Object Store

Para criar o bucket, vá em "Storage" -> Buckets:

![Menu Storage, opção Buckets](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-04.png)

Selecione o compartment em que vamos criar o bucket, no caso o Comp_TESTE:

![Seleção do compartment Comp_TESTE](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-05.png)

Depois clique em "Create Bucket". Aqui vou criar o "bucket-export":

![Criação do bucket-export](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-06.png)

O restante dos campos mantive inalterado.

### 3. Domínio

Para criar o domínio, acesse "Identity & Security" -> Domains -> Create Domain.

> OBS: não esqueça de sempre selecionar o compartment que você criou anteriormente.

![Menu Identity & Security, opção Domains](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-07.png)

![Botão Create Domain](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-08.png)

Aqui vou criar o Backup_domain, pois pretendo usar esse domínio para usuários que acessam apenas o Object Store, para operações de export, import, backups e manutenção de block volumes.

Aqui temos algumas informações para configurar:

![Configuração do domínio, parte 1](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-09.png)

![Configuração do domínio, parte 2](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-10.png)

Poderíamos não criar um usuário administrativo agora e criá-lo depois, mas fazer isso aqui já facilita a criação do user.

> Importante: informe o e-mail na criação do usuário, se for criá-lo neste momento. Se for criar depois, na aba Identity, marque a flag para usar o e-mail como username. Do contrário, o procedimento não funcionará corretamente.

Feita a criação do domínio e do user, vamos criar o nosso grupo de privilégios e atribuir esse grupo ao nosso usuário.

### 4. Grupos

Acesse "Identity & Security" -> Domains e abra o domínio criado:

![Lista de domínios](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-11.png)

Agora vá na aba "User management" -> Groups -> Create Group:

![Criação de grupo na aba User management](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-12.png)

Aqui vamos criar o grupo "ExportObjectStoreGroup" e atribuí-lo ao nosso user, que no meu caso é o e-mail criado na tela de domínio.

![Atribuição do usuário ao grupo](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-13.png)

Com o grupo criado e atribuído ao user, podemos seguir para a criação das policies para esse grupo.

### 5. Policies

Neste ponto vamos criar políticas que permitem aos usuários do grupo criar, modificar e excluir dados do Object Store no nosso bucket. Em "Identity & Security" -> Policies, vamos criar a "ExportObjectStorePolicy":

![Criação da policy ExportObjectStorePolicy](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-14.png)

Podemos usar o modo guiado, em que há uma caixa de seleção para escolher qual tipo de acesso queremos conceder (por padrão tudo é negado), como "Storage Management" ou "Network Management". Selecionando Storage Management, na segunda caixa temos todos os tipos de permissões relacionadas ao gerenciamento do Object Store e nada mais. Aqui, mude para o modo manual e adicione as linhas abaixo:

```
Allow group 'Backup_domain'/'ExportObjectStoreGroup' to manage file-family in compartment Comp_TESTE
Allow group 'Backup_domain'/'ExportObjectStoreGroup' to manage buckets in compartment Comp_TESTE
Allow group 'Backup_domain'/'ExportObjectStoreGroup' to manage objects in compartment Comp_TESTE
Allow group 'Backup_domain'/'ExportObjectStoreGroup' to read buckets in compartment Comp_TESTE
Allow group 'Backup_domain'/'ExportObjectStoreGroup' to read objects in compartment Comp_TESTE
Allow group 'Backup_domain'/'ExportObjectStoreGroup' to read buckets in compartment Comp_TESTE
Allow group 'Backup_domain'/'ExportObjectStoreGroup' to manage objects in compartment Comp_TESTE where any {request.permission='OBJECT_CREATE', request.permission='OBJECT_INSPECT'}
```

![Policy em modo manual](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-15.png)

### 6. Geração de API Key para o usuário

Vamos voltar à tela de domínio e acessar o nosso usuário:

![Acesso ao usuário no domínio](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-16.png)

Dentro do usuário, vá até a aba API Keys e adicione uma nova API Key:

![Aba API Keys do usuário](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-17.png)

Criaremos a API Key com a opção "Generate API key pair" e, antes de fechar a tela, faremos o download de ambas as chaves:

![Geração do par de chaves da API Key](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-18.png)

Após clicar em "Add", será mostrada uma tela com várias informações, inclusive a fingerprint, que usaremos na configuração da credencial dentro do banco. Salve todas essas informações em um bloco de notas para uso futuro. Depois de criada, você também consegue vê-las clicando nos três pontos ao lado da key criada:

![Configuration file preview com os dados da API Key](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-19.png)

### 7. Realizando o export via SQL*Plus

Assumindo que o seu ADB Transaction Processing (ATP) já está provisionado e devidamente configurado para acesso via sqlplus usando a wallet, podemos seguir criando uma tabela para realizar o export:

```sql
conn admin/MyPassword123@adb1_high

create user testuser identified by "MyPassword123";
alter user testuser quota unlimited on data;
grant create session to testuser;
grant dwrole to testuser;

create table testuser.t1 as
select level as id,
       'Description for ' || level as description
from   dual
connect by level <= 1000;

commit;
```

Agora vamos criar a nossa credencial com o comando abaixo. Os dados salvos no passo anterior, no momento da criação da API Key, têm tudo o que é necessário: basta substituí-los, abrir a chave privada e colocá-la no campo `private_key`:

```sql
begin
  dbms_cloud.create_credential(
    credential_name => 'obj_store_cred_teste',
    user_ocid       => '',
    tenancy_ocid    => '',
    private_key     => '-----BEGIN PRIVATE KEY-----
Key Here
-----END PRIVATE KEY-----
OCI_API_KEY',
    fingerprint     => '');
end;
/
```

![Credencial criada com sucesso no SQL*Plus](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-20.png)

Caso precise dropar e recriar a credencial, use o comando abaixo:

```sql
begin
  dbms_cloud.drop_credential(credential_name => 'obj_store_cred_teste');
end;
/
```

Com a credencial criada, já podemos executar o nosso export via SQL*Plus. Temos duas opções de URI.

#### Opção 1: URI "swiftobjectstorage"

Formato da URI:

```
https://swiftobjectstorage.{region}.oraclecloud.com/v1/{namespace}/{bucket-name}/{file-name}.dmp
```

Comando:

```
expdp admin/MyPassword123@adb1_high \
tables=testuser.t1 \
directory=data_pump_dir \
credential=obj_store_cred_teste \
dumpfile=https://swiftobjectstorage.sa-saopaulo-1.oraclecloud.com/v1/grakl8yi5ivn/bucket-export/t1.dmp \
exclude=statistics
```

![Execução do expdp com a URI swiftobjectstorage](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-21.png)

Validação do objeto criado:

![Dump criado no bucket, visto pelo swiftobjectstorage](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-22.png)

#### Opção 2: URI "objectstorage"

Formato da URI:

```
https://objectstorage.{region}.oraclecloud.com/n/{namespace}/b/{bucket-name}/o/{file-name}.dmp
```

Comando:

```
expdp admin/MyPassword123@adb1_high \
tables=testuser.t1 \
directory=data_pump_dir \
credential=obj_store_cred_teste \
dumpfile=https://objectstorage.sa-saopaulo-1.oraclecloud.com/n/grakl8yi5ivn/b/bucket-export/o/t1_1.dmp \
exclude=statistics
```

![Execução do expdp com a URI objectstorage](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-23.png)

Validação do objeto criado:

![Dump criado no bucket, visto pelo objectstorage](assets/posts/oracle-cloud-exportando-dados-do-autonomous-database-para-o-object-storage-com-api-keys-24.png)

## Conclusão

Neste post vimos como preparar o ambiente e executar export operations em um ADB, passando por:

- Criação de users
- Criação de grupos
- Criação de domínios
- Criação de buckets
- Criação de compartments
- Criação de policies
- Criação de API Keys
- Execução do export com Data Pump

**Próximo post:** [Oracle Cloud: importando dados no Autonomous Database a partir do Object Storage com API Keys](#post-oracle-cloud-importando-dados-no-autonomous-database-a-partir-do-object-storage-com-api-keys). Nele usamos o dump gerado aqui para importar a tabela com `impdp` e `remap_table`.

## Referências

- [Oracle Cloud : Autonomous Database (ADW or ATP) - Export Data to an Object Store (expdp) - ORACLE-BASE](https://oracle-base.com/articles/21c/oracle-cloud-autonomous-data-warehouse-export-data-to-object-store-expdp)
- [Oracle Cloud : Autonomous Transaction Processing (ATP) - Create Service - ORACLE-BASE](https://oracle-base.com/articles/vm/oracle-cloud-autonomous-transaction-processing-atp-create-service#connecting-to-the-atp-service)
- [DBMS_CLOUD Package (on-prem) and Auth Tokens | The ORACLE-BASE Blog](https://oracle-base.com/blog/2025/01/31/dbms_cloud-package-on-prem-and-auth-tokens/)
- [Manage User Roles and Privileges on Autonomous AI Database](https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/manage-users-privileges.html#GUID-6B4C50AA-1286-4832-99BA-BE12440A49D8)

Por hoje é isso, pessoal. Espero que esse conteúdo ajude de alguma forma. Caso tenham alguma dúvida, podem me mandar um e-mail com o título da postagem, assim como sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!
