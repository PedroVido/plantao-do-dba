---
title: Oracle OCI - Criando backup de um banco OnPremises em um Bucket na OCI
date: 2026-06-30
tech: Oracle
topic: Backup
summary: O Oracle Database Backup Module é um componente essencial para integrar o banco de dados Oracle ao Oracle Database Backup Cloud Service, permitindo que backups sejam...
---

Olá pessoal, hoje trago um assunto muito interessante de um caso onde havia a necessidade de um teste de restore de um ambiente real para caráter de auditoria. O backup estava na OCI, dessa forma foi necessário configurar o opclib no Exadata onde o ambiente deveria ser restaurado e eu fiquei pensando, seria possível realizar o backup de um banco OnPremises direto no bucket OCI? E a resposta é Sim. Pense nas possibilidades. Dessa forma decidi testar em meu ambiente OnPremises de testes um backup em um Bucket na minha conta de teste na OCI.

Sobre o Oracle Cloud Backup Module

O Oracle Database Backup Module é um componente essencial para integrar o banco de dados Oracle ao Oracle Database Backup Cloud Service, permitindo que backups sejam realizados diretamente na nuvem de forma segura e eficiente. Ele funciona em conjunto com o Recovery Manager (RMAN), oferecendo recursos como configuração de canais de backup e recuperação, compressão e criptografia dos dados, além de suporte para armazenamento em buckets imutáveis do Oracle Cloud Infrastructure (OCI), garantindo maior proteção contra alterações ou exclusões não autorizadas. Com esse módulo, empresas conseguem automatizar o processo de arquivamento, reduzir custos de infraestrutura local e assegurar a disponibilidade de seus dados críticos em ambientes de nuvem altamente escaláveis..

Dessa forma vamos ao que interessa.

A primeira coisa é configurar a parte mais burocrática: Domínio, usuário, grupo, policy e API Keys, depois disso é pôr para rodar.

1- Criando Domínio na OCI

Na Oracle Cloud Console vamos no menu de Hamburger > identity & Security > Domains:

![](https://blogger.googleusercontent.com/img/a/AVvXsEiuUV_CG5QHtBLajmmwqHiMdoCMf0Y7Z9-t6iV8UdocIR44N6CAmi1RNlAlX1o0DgJQivY5OJPLN5p24xQuLlpH_7GkHZ-MsMJjwN0NKLiOPfTd2Pq9ZHhj8UxJk7ltSS8AalGYaUssaHClmh3uWh1DAJNgJugkV3Q6h5CZAFSEH_rxiEDKyzu_cXvLEKZy=w648-h517)

Crie um domínio novo onde ficará o seu user de backup, assim você consegue segregar usuários, permissões e tem uma infraestrutura mais organizada.

No meu caso criei "meu_dominio" com o tipo ""Free", no compartment a qual posteriormente vou criar o bucket no ObjectStore:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgaLU8Mx4HNCzp5EuseZl9KqOs0db_cGtT1m0IE5gMweUdQCyNmFnnlu2YlfD3U66aLMGOWItUF4c4wYMehUm2k3_AbheyJP0pDc3TWtM9EjI7Eu9G-fJGVMZTpVbQZhLmnFPEfROFXjoXM_E3wdqMmCPO0WdCBVolzSrlkSNnmnx_UxlCwvNk7hB30bwj6=w671-h287)

2- Criando Usuário na OCI

Agora clicando no domínio criado, vamos até a aba "User Management" onde vamos criar o nosso user de backup:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjoRgtLREb8-r3atafXPB1U5rP5yCtcZ8fN9DTCGdCKHTuf8TYxihp2ppWhmXhl50IdkXIA6R7IMcbKVwtxFxnMnYMeD6sIT9fubC3n9LvFWUSPmB2UrnoBcozke50gOySGkbMsOLZHvU73SOP2L2C6JOxJAL1mkMcZGHwqzs5jEXVga7Fl2v0Ed7XJkt9h=w661-h541)

Aqui eu criei o user "rmanbkp", informe um E-mail para fazer o primeiro login, configure o MFA e realize o primeiro acesso para ativar o user.

3- Criando Grupo na OCI

Na mesma aba de User Management mais abaixo temos a opção para criar grupos, adicione o user criado anteriormente:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgOAahA6fLEiU0ILpo1naAxLlqvSNeZ3MWn4p_Ds1E-thaMX289i80Ge87fkAUV2CqfbTne76AIjaopoB6aClKJ9SmO9r-srE_lRBS4auPt2Y4XuXNcxrE08LqzwN9Oto7tdfMiiGSodpUeq6FCo8rDzn5qPlibvv0Nd3vuGS5Ow58li8HER8W3i_3w2HXf=w655-h501)

4- Criando Policies na OCI

Agora que temos o Domínio onde ficará nosso user, e o grupo, tudo segregado, vamos criar as policies para aqueles users que vão de fato poder trabalhar com os backups e os buckets.

Ainda em Identity & Security vamos para a aba de "Policies", onde vamos criar uma policy que será atribuída ao grupo a qual criamos anteriormente.

Aqui vamos selecionar o nosso domínio criado, o grupo a qual a policy se aplica e o compartment, junto com as políticas de admin no ObjectStore conforme abaixo:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjLcXPUOPGu0AxViQ4mPPvnns4oGwSbCQPO0_dIhrbAdLGcKSbjQSBYpM2UzfHFQe2Pp7G_nJ4kTddkkQiSPl2qYN3vFHW5fcDYxxiASyF4jsSufa-VlIvULzwn1AVxT4HfFn0yq7Yec4AnEaHA9LKUCrua0J_DVAiA_6bppgbvGdELrxoPLmb0MT1_jsjR=w643-h654)

dfdfd

5- Logando com o user de backup criado

Agora vamos logar com o user "rmanbkp" para criar o nosso Bucket no ObjectStore.
Deslogue da Cloud Console e faça o login com o user "rmanbkp":

![](https://blogger.googleusercontent.com/img/a/AVvXsEhkueFf5ve_oc3yAVMsmGA8h1lpXzI8lh5s4xo1N7WbmiIGrb0ILxYvtlvZ9M-K5P7dzT7GwKzVUKPYFJjCGfMbe_Xf5ykATN7zG-k8F9s-wfkZO5880XBMLYES9CPWPShJjf54GEa2XqkmVjCEC8j2pOtIc7PNV7zTIEwP5b8uIEyB3JV3M4nt9E4xRy9f=w651-h429)

![](https://blogger.googleusercontent.com/img/a/AVvXsEj-pYyYDAjs4tjC6dTlSbFsMPZXEXKonn_5zg-yj8iFFp1yLOXmAEcWcSfKQtlH2JC6To_0rDRXugXDaEO_kE-_edeszstYudOap42Q6LJNSWDiICRyAy-4Aw9WyHCA5fuVCMa7Er-ZSAOW4D7GqgTGwDfhK5qXwLGipDTVYHGjyAWkpayBNJkKJQwg_YdF=w649-h674)

No menu de Hamburger acesse Storage > Bucket:

![](https://blogger.googleusercontent.com/img/a/AVvXsEhRC1bioEy_9i5hAI_q_qSFLmNmEdO2Mt9l3TUBE1OB2OBAW_3M8TxzxwqHrIlShbMQsE2iBFnsG5QDi6QE0b8PfUEHWmlFp58AROhR8SSOMGiwLO-CG7-Je_l2ZhZrj1V9lNdrUIWF_MRVYiNMiFE6TlC-XGS4NZkJyfiJTUKt14JO9om3VOroTEueq_6H=w666-h108)

Aqui vamos em "Create Bucket" e vamos alterar apenas o nome do bucket para "bucket-bkp-teste":

![](https://blogger.googleusercontent.com/img/a/AVvXsEgXRcXLHZGlT_LSYMdzKMk5OCGndJQVxfvPRZM4dxBnbQZ5AoieIuu7nRGoa3C54W2DZPdP8_pFkdeul3d8dLiHh_cakqHNRiHEfsI-t7tk9ZSKnD_6YMmcyxvFMd2xVgOki6TCL6CuAy-dJAjVtEn8MtRw_g7oeEX4-I0PFH7m5OiXahf8Piq4t8RCqekb=w660-h666)

Agora com tudo no lugar vamos acessar o nosso usuário para realizar a geração da API Key do user rmanbkp a qual agora tem acesso para gerenciar o bucket.

6- Gerando API key para o user

Clique no canto superior direito, em profile e depois no nosso usuário "rmanbkp", vamos na aba API Keys.

Aqui vamos realizar as seguintes ações:

1- Clicar em "Add API Keys".
2- Com a opção já pré selecionada "Generate API Key pair" vamos realizar o download de ambas as chaves, pública e privada e salvar para uso posterior.
3- Abra a chave pública em um notepad.
4- Clique na opção "Paste public key" e copie todo o conteúdo da chave pública aberta no notepad para dentro da caixa de texto.
5- Clique em Add.

Feito tudo isso, agora temos em mão a fingerprint da chave privada que vamos usar na configuração do opclib:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgck4YCpsYC0UpWHUceSeZSVU3-NJfzhTJV8-leQnfbILBtrK43563LqUtcJTVMYaL1jIx8ixxPgXz-JogcYtXm2VHcX2XMZT1rGDTKZ5fSRw-u5JUNNolODwHPifXr6TW3o-Vaby4EnFaa9ewrrBnposLuuoex_XkC2ZEDir1mAYUI6kNa9XqxQq1kQGDt=w665-h258)

Agora falta apenas baixar, instalar o opclib e executar o backup.

7- Baixando o opc Install

[link para download](https://www.oracle.com/database/technologies/oracle-cloud-backup-downloads.html)

Após realizar o download, vamos seguir para nossa VM onde vamos copiar o zip, e ambas as chaves geradas anteriormente (pública e privada) para realizar a configuração.

Aqui vou deixar a minha estrutura para a instalação e segregação dos componentes que envolvem o Oracle Database Cloud Backup Module, você pode configurar onde achar melhor.

Dir base: /u02/app/oracle (Onde será descompactado o oci_installer.zip)
Dir da lib: /u02/app/oracle/immutable/lib (Criado na instalação)
Dir da Wallet: /u02/app/oracle/immutable/wallet (Criado na instalação)
Dir da config: /u02/app/oracle/immutable/config (Criar apenas a pasta config vazia)

mkdir /u02/app/oracle/immutable/config

*OBS - Garanta que as permissões estejam corretas (oracle:oinstall).*

Descompacte o zip no Dir base.

8- Configurando o opclib

Agora vamos a sintaxe do comando do opc_install :

```
java -jar oci_install.jar \
-host https://objectstorage.sa-saopaulo-1.oraclecloud.com \
-pvtKeyFile /u02/app/oracle/immutable/config/rmanbkp-2026-06-30T02_29_06.224Z.pem \
-pubFingerPrint 4a:7f:b7:ed:c4:64:65:45:fc:f6:74:a6:3c:68:81:20 \
-uOCID ocid1.user.oc1..aaaaaaaaprtbjcuh6e77e4yv5lnv762xtbph746fjclv7yhqypqeux4jvfmq \
-tOCID ocid1.tenancy.oc1..aaaaaaaajbrbfexjreqx7j2bsvp3tukur3vmipgtk4vmff6f43rgk4ehvf5q \
-cOCID ocid1.compartment.oc1..aaaaaaaa2m6rygaythbirnrnq4s35lk6hmn5gnuqrdjnpzfk5ihhimgrtyba \
-walletDir /u02/app/oracle/immutable/wallet \
-libDir /u02/app/oracle/immutable/lib \
-configFile /u02/app/oracle/immutable/config/opcORCL.ora \
-bucket bucket-bkp-teste
```

Abaixo a descrição de cada parâmetro para realizar a instalação:

host - Se trata do host na OCI, deve ser usado o mesmo caso a sua region seja São Paulo, caso seja diferente trocar apenas a region na string : https://objectstorage.<New_Region>.oraclecloud.com
pvtKeyFle - Se trata da chave privada a qual baixamos e deve ser colocada dentro do servidor e fazer o apontamento para o arquivo.

pubFingerPrint - Se trata da fingerprint da chave pública a qual criamos na tela de usuário

uOCID - Se trata do OCID do user de backup "rmanbkp"

tOCID - Se trata do OCID do tenancy a qual você está logado

cOCID - Se trata do OCID do compartment a qual se encontra o bucket - "comp_TESTE"

walletDir - Caminho a qual as credenciais vão ser criadas (se não existe será criado automaticamente)

LibDir - Caminho a qual será feito o download da lib (Criado automaticamente)

configFile - Onde serão geradas as configurações do bucket. (Deve apenas informar o caminho e um nome de arquivo para ele criar e popular)

bucket - Nome do Bucket a qual criamos anteriormente "bucket-bkp-teste"

Existem outros parâmetros que podem ser usados, caso deseje dar uma olhada, segue a nota para consulta. [Link.](https://docs.oracle.com/en/cloud/paas/db-backup-cloud/csdbb/installing-oracle-database-cloud-backup-module-oci-classic.html#GUID-F6E36F00-6464-4FC4-8511-11FD839B760F)

Com todas essas informações preenchidas podemos agora realizar a configuração. Dentro da pasta descompactada você encontrará um arquivo "oci_install.jar", a qual vamos usar para realizar a configuração.

![](https://blogger.googleusercontent.com/img/a/AVvXsEicvS0egL-OAK8WZGjy_gDBGGjpDUvNVw2azWGo7PYTRnv-5MVhLoW-FoSSqHpYEtlQxTMWWatSubM4wiWqyBANYgUqS4mFkVjZvpJJWGHNs8-7CelLjdvByNRooguKj7FIevn6XRxQzzyGwqFk3Px_5kSWy6g2G79yuOHEGSczPbiR7UNtHj8cSU7qmcD3=w666-h275)

*OBS - Caso apresente algum erro, valide a variável PATH, se o java está apontado corretamente e se o JDK mais atual está instalado na máquina.*

Se tudo estiver correto, os arquivos já foram configurados na pasta wallet, lib e config e agora já podemos realizar as operações de backup para dentro do bucket de maneira ágil e o melhor de tudo, encriptado.

9- Realizando um backup para o Bucket OCI

Aqui podemos ter várias abordagens para realizar as operações de backup, configurar o device direto na configuração do RMAN :

```
CONFIGURE CHANNEL DEVICE TYPE 'SBT_TAPE' PARMS 'SBT_LIBRARY=/u02/app/oracle/immutable/lib/libopc.so,ENV=(OPC_PFILE=/u02/app/oracle/immutable/config/opcORCL.ora)';
CONFIGURE DEFAULT DEVICE TYPE TO SBT_TAPE;
```

onde SBT_LIBRARY nós apontamos para a libopc.so a qual fizemos o download via jar e SBT_PARMS apontamos para o arquivo de configuração gerado na pasta config.

Podemos configurar durante a alocação dos canais :

```
run {
ALLOCATE CHANNEL t1 DEVICE TYPE sbt PARMS 'SBT_LIBRARY=/u02/app/oracle/immutable/lib/libopc.so,ENV=(OPC_PFILE=/u02/app/oracle/immutable/config/opcORCL.ora)';
}
```

Ou podemos também, passar os parâmetros do arquivo opcORCL.ora direto na alocação do canal:

```
rman target /
SET ENCRYPTION ON IDENTIFIED BY 'testtest' ONLY;
run {
ALLOCATE CHANNEL t1 DEVICE TYPE sbt PARMS "SBT_LIBRARY=/u02/app/oracle/immutable/lib/libopc.so ENV=(OPC_HOST=https://objectstorage.sa-saopaulo-1.oraclecloud.com/n/grakl8yi5ivn, OPC_WALLET='LOCATION=file:/u02/app/oracle/immutable/wallet CREDENTIAL_ALIAS=alias_oci', OPC_CONTAINER=bucket-bkp-teste, OPC_COMPARTMENT_ID=ocid1.compartment.oc1..aaaaaaaa2m6rygaythbirnrnq4s35lk6hmn5gnuqrdjnpzfk5ihhimgrtyba, OPC_AUTH_SCHEME=BMC)";
backup current controlfile;
}
```

Dessa forma, vou usar a última opção pois foi a única que funcionou para mim em ambiente de teste mas em ambientes produtivos as duas primeiras opções funcionaram perfeitamente para atividades de backup, restore, crosscheck e etc.

Abaixo a execução de um backup full do banco de dados ORCL OnPremises para o Bucket:

Habilitar o ENCRYPTION no backup, salve bem essa senha pois sem ela será impossível restaurar o backup caso seja necessário realizar um restore :

```
rman target /
SET ENCRYPTION ON IDENTIFIED BY 'test123' ONLY;
```

```
rman target /
SET ENCRYPTION ON IDENTIFIED BY 'test123' ONLY;
run {
ALLOCATE CHANNEL t1 DEVICE TYPE sbt PARMS "SBT_LIBRARY=/u02/app/oracle/immutable/lib/libopc.so ENV=(OPC_HOST=https://objectstorage.sa-saopaulo-1.oraclecloud.com/n/grakl8yi5ivn, OPC_WALLET='LOCATION=file:/u02/app/oracle/immutable/wallet CREDENTIAL_ALIAS=alias_oci', OPC_CONTAINER=bucket-bkp-teste, OPC_COMPARTMENT_ID=ocid1.compartment.oc1..aaaaaaaa2m6rygaythbirnrnq4s35lk6hmn5gnuqrdjnpzfk5ihhimgrtyba, OPC_AUTH_SCHEME=BMC)";
backup database;
}
```

Output:

```
[oracle@ol8-vm1 config]$ rman target /

Recovery Manager: Release 21.0.0.0.0 - Production on Tue Jun 30 01:24:23 2026
Version 21.3.0.0.0

Copyright (c) 1982, 2021, Oracle and/or its affiliates.  All rights reserved.

connected to target database: ORCL (DBID=1746525732)

RMAN> SET ENCRYPTION ON IDENTIFIED BY 'test123' ONLY;

executing command: SET encryption
using target database control file instead of recovery catalog

RMAN> run {
ALLOCATE CHANNEL t1 DEVICE TYPE sbt PARMS "SBT_LIBRARY=/u02/app/oracle/immutable/lib/libopc.so ENV=(OPC_HOST=https://objectstorage.sa-saopaulo-1.oraclecloud.com/n/grakl8yi5ivn, OPC_WALLET='LOCATION=file:/u02/app/oracle/immutable/wallet CREDENTIAL_ALIAS=alias_oci', OPC_CONTAINER=bucket-bkp-teste, OPC_COMPARTMENT_ID=ocid1.compartment.oc1..aaaaaaaa2m6rygaythbirnrnq4s35lk6hmn5gnuqrdjnpzfk5ihhimgrtyba, OPC_AUTH_SCHEME=BMC)";
2> 3> backup database;
}4>

allocated channel: t1
channel t1: SID=40 device type=SBT_TAPE
channel t1: Oracle Database Backup Service Library VER=19.0.0.1

Starting backup at 30-JUN-26
channel t1: starting full datafile backup set
channel t1: specifying datafile(s) in backup set
input datafile file number=00001 name=/u02/oradata/ORCL/system01.dbf
input datafile file number=00003 name=/u02/oradata/ORCL/sysaux01.dbf
input datafile file number=00004 name=/u02/oradata/ORCL/undotbs01.dbf
input datafile file number=00007 name=/u02/oradata/ORCL/users01.dbf
channel t1: starting piece 1 at 30-JUN-26
channel t1: finished piece 1 at 30-JUN-26
piece handle=074rtuv2_7_1_1 tag=TAG20260630T012450 comment=API Version 2.0,MMS Version 19.0.0.1
channel t1: backup set complete, elapsed time: 00:03:25
channel t1: starting full datafile backup set
channel t1: specifying datafile(s) in backup set
input datafile file number=00010 name=/u02/oradata/ORCL/orclpdb/sysaux01.dbf
input datafile file number=00009 name=/u02/oradata/ORCL/orclpdb/system01.dbf
input datafile file number=00011 name=/u02/oradata/ORCL/orclpdb/undotbs01.dbf
input datafile file number=00012 name=/u02/oradata/ORCL/orclpdb/users01.dbf
channel t1: starting piece 1 at 30-JUN-26
channel t1: finished piece 1 at 30-JUN-26
piece handle=084rtv5g_8_1_1 tag=TAG20260630T012450 comment=API Version 2.0,MMS Version 19.0.0.1
channel t1: backup set complete, elapsed time: 00:01:25
channel t1: starting full datafile backup set
channel t1: specifying datafile(s) in backup set
input datafile file number=00006 name=/u02/oradata/ORCL/pdbseed/sysaux01.dbf
input datafile file number=00005 name=/u02/oradata/ORCL/pdbseed/system01.dbf
input datafile file number=00008 name=/u02/oradata/ORCL/pdbseed/undotbs01.dbf
channel t1: starting piece 1 at 30-JUN-26
channel t1: finished piece 1 at 30-JUN-26
piece handle=094rtv85_9_1_1 tag=TAG20260630T012450 comment=API Version 2.0,MMS Version 19.0.0.1
channel t1: backup set complete, elapsed time: 00:01:05
Finished backup at 30-JUN-26

Starting Control File and SPFILE Autobackup at 30-JUN-26
piece handle=c-1746525732-20260630-00 comment=API Version 2.0,MMS Version 19.0.0.1
Finished Control File and SPFILE Autobackup at 30-JUN-26
released channel: t1

RMAN>
```

Agora vamos validar dentro do bucket os arquivos criados.

Os backups foram criados com sucesso como podemos ver abaixo:

![](https://blogger.googleusercontent.com/img/a/AVvXsEi3QPB6z0_EOiH3AIx6iJocYqVNYPZf9nuOBTckAM7r7cEc-v0BCUMrKoR69zVb2iihv6YJSoq8SwRU2rnBJGbB6j2LAxp8rHXB7AtBkDpnWKGgz0_AoiobEB99Q-VjcUTQbW8yp4EFTQ5FIOf90RyLu0_e0OMCY3PhNAXvla-h8w_4xXtrkf_DhJLIFoQ8=w664-h241)

Conclusão

O Oracle Database Backup Module conecta seu banco de dados Oracle diretamente ao Oracle Cloud Infrastructure, permitindo backups automáticos, seguros e escaláveis. Com integração ao RMAN, suporte a compressão, criptografia e buckets imutáveis, ele garante proteção contra exclusões indevidas e reduz custos de infraestrutura local. Uma solução prática para manter seus dados críticos sempre disponíveis na nuvem.

Tópicos abordados

- Gerenciamento de Users, Domínios, Grupos e Policies no OCI
- Criação de Bucket no ObjectStore OCI
- Criação de API Keys na OCI
- Configuração do Oracle Cloud Backup Module em um ambiente OnPremises
- Execução de backup OnPremises para dentro do Bucket OCI

Referências

- [Link 1](https://docs.oracle.com/en/cloud/paas/db-backup-cloud/csdbb/installing-oracle-database-cloud-backup-module-oci.html#GUID-4CB8F021-3B10-4E44-950C-4F799C66CC9D)
- [Link 2](https://www.henryxieblogs.com/2020/07/how-to-rman-backup-oracle-database-19c.html)
- [Link 3](https://docs.oracle.com/en/cloud/paas/db-backup-cloud/csdbb/preface.html#GUID-3995AD12-3466-4B7C-9E43-948E2EBE1A23)
- [Link 4](https://docs.oracle.com/en-us/iaas/Content/GSG/Tasks/addingusers.htm)
- [Link 5](https://blogs.oracle.com/cloud-infrastructure/configuring-oci-object-storage-access-control-policies)

Por hoje é isso pessoal, espero que esse conteúdo ajude de alguma forma e caso tenham alguma dúvida podem deixar aqui nos comentários ou me mandar via E-mail com Título da postagem, meu E-mail para envio de dúvidas e sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!!
