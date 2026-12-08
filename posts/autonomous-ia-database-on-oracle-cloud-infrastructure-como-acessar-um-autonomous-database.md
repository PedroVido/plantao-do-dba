---
title: Autonomous IA Database on Oracle Cloud Infrastructure - Como acessar um Autonomous Database usando Wallet
date: 2026-03-21
tech: Oracle
topic: Cloud
summary: Acessar o site da Oracle Cloud e criar sua conta gratuitamente (se você já criou previamente, pule esse passo)
---

Olá, a finalidade desse post é mostrar como criar uma conta Free Tier (always free) na Oracle Cloud, provisionar um ambiente Oracle Autonomous Database e realizar o acesso via internet de maneira segura fazendo uso de uma Wallet.

Primeiro Passo - Criando a Conta

Acessar o site da Oracle Cloud e criar sua conta gratuitamente (se você já criou previamente, pule esse passo)

Use o link [Infraestrutura de Nuvem | Oracle Brasil](https://www.oracle.com/br/cloud/) para acessar a página Inicial da OCI.

Na tela haverá o botão em verde: "Teste a OCI gratuitamente". Clique nele.

Na tela você verá como funciona a conta gratuita na OCI que basicamente te dá 300 dólares nos primeiros 30 dias para usar e testar todos os serviços da OCI além do Always Free. A qualquer momento durante os primeiros 30 dias ou depois você pode mudar para o pagamento por uso (Pay as you Go) ou seja, você paga apenas pelo que exceder os valores mensais gratuitos. Se você não fizer nada após 30 dias você ainda continuará recebendo os serviços always free na sua conta.

Clique em "Comece gratuitamente" e insira seus dados para criação da sua conta gratuita. Serão solicitados dados como nome, E-mail e senha, preencha tudo.

Após criar a conta, no primeiro login será necessário cadastrar o MFA para garantir a segurança de acesso com um autenticador de dois fatores, cadastre e após isso será direcionado para a tela inicial da console:

Segundo Passo - Acessando a console

Já na tela inicial da console, abaixo podemos ver que no canto superior esquerdo temos uma mensagem informando que nossa conta é uma conta gratuita e podemos fazer o Upgrade para uma conta paga a qualquer momento.

![](https://blogger.googleusercontent.com/img/a/AVvXsEgiQfyibVk0I3OB9qRdlZkUrtDGjYxFbxeSVPGeAt8sfdEKyrxb9tEmJzKqx2RPLcwGuETJF8M-gQd5njK8SHczGU5g2d9XLnTqeEL6T_Tlmtd-4iwaIYI-YRapDcVrv4jFoAz7gS6WyD81tsadydFOkrfey_IGkSud3Txg3x1RltM3A5dZ555LnIOqW-NW=w654-h305)

Ainda nessa página, vamos clicar no menu de Hamburger que se encontra no canto superior esquerdo e depois vamos clicar na seção "Identity & Security" e depois em "Compartments", onde vamos clicar em "Create Compartment" :

![](https://blogger.googleusercontent.com/img/a/AVvXsEiMKF1jZJuA9D3AsQQJvGNgrR6lBMVT_NToJX1T6cynGQkSZRGSlXaMp6P2ltqFziWMSq7-JtL23SKlrtjr8qv4fnUYTQSESlXl3xoMmjHt3I5IL21dXPAHsKPROfmbf76jNp0UEXa4JVa5NBghdYUpQdv4c0byVj2s6V_agGh111g509G8gmrnnGkXBrNI=w646-h338)

![](https://blogger.googleusercontent.com/img/a/AVvXsEhrvpjyVCzTHvnLK1rHaonnPA1oXArxVFFlvNdlnoJz9FGq8YFnuLd6bukuZ1lvHXxYEM_BlCAolby0xZRJYP4PCUfrBZQY5g0S0v85rGTt6Awp5FMeKLEPJbILh8NXnQ1dYVIxU0OtfG9lnw666RBB99dY3sjbyNqXsMQpqXY2amRvGhurbF3egh7nGu0j=w651-h205)

![](https://blogger.googleusercontent.com/img/a/AVvXsEjfD4eHmc1wdVgFNh6v-IATmDjPMb6PF3UQf7uytnil9PZ9YluBpWXFq4EbXqKOvTJ0_EBxapUm3exkbZFULTQCGRM6YDF34QEPot7kFP7CMP-bDhcmE14Y0Zf-2IgUEvqWSar9dpZiaMI6LlzaBNA_VrP63rrNjzr_xmBrRUOTY5B5k340yBAiLqiIIjwJ=w650-h163)

Na tela de Compartments vamos criar um novo para abrigar o Banco de Dados que iremos criar, assim conseguimos segregar recursos nesse Compartment e organizar o ambiente ao nosso modo. O Nosso novo compartment chamará "Comp_TESTE" e será colocado dentro do Root Compartment (pedrohvido).

![](https://blogger.googleusercontent.com/img/a/AVvXsEjA0g5SJyt4zrnzl5OG3FtWC-j4NoNglzxGjyuZs-KOqJ-Duwg1XLvDgyqZ2TVV_OYCXI45ofYvxC9A30s2cw2zgLpJA76XepOO1dF8jK1XjHo5o_9_czA-qrP4EHVC5sYNYxZqIJjixRXaxGP7ez3HmKBOgBBfUC8To3hbVc6iLUucVtK_30X9u2Ss0TXo=w649-h243)

Nessa tela podemos adicionar tags ao compartment para realizar um tipo de gerenciamento dos serviços mais refinado, mas para esse laboratório não faremos uso deste recurso.

Clique em "Create Compartment" para seguir com a criação.

Agora já é possível ver o nosso compartment criado:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgM1R0XEvQvuP6L54a35XMMx2y1NLEKSzrjR466eyjqi_awPfVqJIuZsJ_0H818Nz4MhixRqFAYqZTdwH_9VzhYOQ0-yAiWxJgulvKqL2h7Wg4pvUJpm9j48mFmNrl05mMNQXXugKbIw7_UMCp6OmCyp35qEJF-U8YpVXuDPAV97miBJdcLmIKqESTm76jH=w665-h158)

Terceiro Passo - Provisionando um Autonomous Database

Agora que temos o nosso novo compartment Comp_TESTE, vamos seguir criando o nosso Banco de Dados. No menu de hamburger, vamos selecionar a opção "Oracle AI Database" e depois "Autonomous AI Database":

![](https://blogger.googleusercontent.com/img/a/AVvXsEjEheXd3bzcG-CaBV6IXYsbymbKxd64o5Zf4uWLAnzLjE7k39jefZw4yU3yjvYzKmgmorjRqHaUuiIhg-98NiKEsoYv35sZ0iAVQa6Bl8Qz1D9PJzHiYs3ixdokgYwDs6arui5iZRrUEh6bhlDRRQ4rT5EJNVLCg5i-1qaFRauchHU8VmBuRlsZkVDeX0tN=w661-h203)

Como ainda não temos nenhum ambiente, devemos criar um novo Banco, clique em "Create Autonomous AI Database":

![](https://blogger.googleusercontent.com/img/a/AVvXsEguvVC_CU8X5X0WQElmc7eK3DcwTTZzuCxB0YFZXvyfD1ny1JzaZSgRBu3rI-u-tQyMYhKghL7K53ejjuqLeD7k-PPZwzUHKqdVHtBaB1g1hJtbUDItLqf-xQDA9WRNGUjkQQXPz-QFPRRGyImeXQLW31De0KTQ3qkSVB_RrkCZakW6X10BOe8cuchhJFpQ=w658-h199)

Nesta tela devemos realizar algumas configurações, como display name, Database name e Compartment, devemos usar o compartment criado e selecionar as opções Transaction Processing e habilitar a flag Always Free. Selecione a versão 26ai.

- Display name: Nome do nosso ambiente "ATP_TESTE"
- Database name: Nome do nosso banco autonomous "ATPDB"
- Compartment: Usar o compartment que acabamos de criar "Comp_TESTE"

![](https://blogger.googleusercontent.com/img/a/AVvXsEj-T-H-fTcn0oxg5UieHWt0CG7H9aV6uAxVNg3OBSxWmatVp8i8ai6v1GWj21uik7mDeC23nGM9OSx-3T8dBNPYpoIc1aec7AGK5UTatdEoPo6I--la5KzQO7aF6MPF7DM6hzunFWF_nwn6TYJXzL9heXl07amy8vNyVn2hM1FsW0-rGovsh6zMrP10b-02=w658-h383)

Rolando a tela temos mais algumas configurações para realizarmos:

Vamos configurar a senha do user ADMIN e selecionar a configuração de rede para habilitar o acesso ao banco de dados via internet:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjm5xSQMH2bR8byliAKh3RvCzqpGem95rZCb9e4VwFo3Ttl5xocC_4RCArvsROur6rbbJc2qQL4O0ma7sC10JJTjJIDKFq29_r-aXU7CT3s3w60J2oe5zYhWH5cQJ-P3i2ovUBp-3ZpW7nmaZQsK3LfgVAmEkvvRxn0oKjtXxE_kYoh7_M6R1lQoMQxL37H=w662-h432)

Mantenha o restante das opções sem alteração e clique em "Create" ao final da página:

Nesse momento o nosso ambiente está sendo criado com o status "Provisioning", devemos aguardar alguns minutos até que o status mude para "Available" :

![](https://blogger.googleusercontent.com/img/a/AVvXsEjuHvtKb-rud0MqbvIfIC0yUftbWFvdywVOoeTMLB2tGHXrkh1f8Ga1Xk60GN1Cpunct2HwuJTBffb9qnuxdu2tK8AKM3_q9q_5jrVf7LeQrQ1te_33QEkbYUNOKM5tDfsh6BKQBkw3fzFYem-bhZG_Ul7U9_WDOlEhcTfc2leG5qPQtZKFQnEIKCiHURng=w663-h647)

Após 5 minutos o nosso ambiente foi criado com sucesso:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjaKbtwstzKrCrbd_Q1uyohqbByyRLz8umC4S2WDsmacH_JjU8O-RpzrAT3dmOF4rnzXun-2JHk3NPrKBkBgJRJOyUk4bsudPdUwitMTTvTw3-2vnMM5diF1VbeHiqr4m8_g73So4q49jkH7jL-YQD1SYpcEumkPXJXaZuVdJy8ASWLqkaPA7Wax1cO6Tq1=w665-h735)

Agora com nosso ambiente criado, podemos seguir para a parte que nos interessa, como acessar o ambiente fazendo uso de uma wallet seja ela de instância ou regional, ou através de uma string de conexão segura.

Quarto Passo - Acessando o Autonomous Database

1- Como acessar o ambiente fazendo uso de uma Wallet :

Primeiro devemos acessar a tela de Database Connections :

![](https://blogger.googleusercontent.com/img/a/AVvXsEiPAp--09b5DGkBex52zZ6nHvhB6lXV2q7lMStW2FZIR6wQ3rIUW55kMYNByanAq1JCwfVytWc5v7Xi-xn4NzwwxfBmDvRdz942VkLY924YHJFql-ECBt6IMbsuZ6EJogxZ3-ZC_DflImTesviNwqaskg_W6fBrCXJmiDMbRPkqvUxFRQ78eIGesiGCJQyH=w662-h213)

Será aberta uma nova tela onde teremos todas as informações necessárias para o nosso acesso, nessa tela podemos ver que temos uma seção "Download client Credentials (Wallet)" onde temos dois tipos de Wallet - Instance Wallet e Regional Wallet. A diferença entre ambas é simples:

- Instance Wallet : Contém as credenciais apenas de uma instance, a instance em questão a qual estamos acessando.

- Regional Wallet : Contém as credenciais de todas as instances de banco para a region selecionada.

![](https://blogger.googleusercontent.com/img/a/AVvXsEiMIfBllcFOVnNaedGApf-e1pL9mVlRZQhPpuYok5BeDRTkI1XCFY6Am9fDaiuUsWfEqdv8zbdAcZF9Qug3TM3bkAfIz8XXtdhh68aUaZQlltCGmpn4HDbCt8hTxavGklRwQN2jsuKac0AVpkRiZoDuUadENUZXG7lzfQzCVhor_7M6KYoqkq065ZOtC5C9=w663-h381)

Como não temos outro ambiente nesse laboratório, vamos usar a instance wallet. Dessa forma devemos baixar o arquivo zip na opção "Download Wallet". Salve o Arquivo zip onde achar melhor, mais à frente vamos usar esse arquivo.

![](https://blogger.googleusercontent.com/img/a/AVvXsEjJGtCp15Zcj_CdTQ7dmfVXQgqnflkkO_WKiFD8FgLTCzjlevBY0HI20j7mryxNobLmwrGn-HPQjCaRlWrlL9APTSJ_0HUzNHbAHCG5gDGlHD5UVOhLw45YtxTn5Fx5WM3fnwDPNvmhiFVB5dbHbIILWhrrvZJPgqtSu5vWDxLONw8FF-HGSN9c97erUy0T=w661-h407)

Para realizar o download da Wallet, devemos configurar uma senha, que deve ser diferente da senha ADMIN, para garantir a segurança no acesso/Download. Configure a senha e clique em Download:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgdj5ZqpXoXg3qltaNPplmz_EHtLZKjwnRTTsjZ7wbQhWhkXZfCVknpMHt9T2G8zwyUkjDNhxFsHOpEdZf40FpVChhIiwMvGvWwCBB5UF-JnwoSNal7ftr62BpXgJqkBatvqNBVj0XW3tz_FhnqYheoC16L1ZqZJg-LdIHdZKRXILshYjWOKKYsW-T13ykT=w662-h370)

Com a nossa wallet baixada, vamos usar o SQLDeveloper para realizar o acesso usando a wallet:

![](https://blogger.googleusercontent.com/img/a/AVvXsEg2yXHs7Cnyznam2yWVR3a870vU9qay4EypCP8_dJJ9CsIx4upqJjAvOYZNWEacxPonpTOiXld8zqv6nPq9WjNlEAEi3wBJqpGeH5i6xoVBINyWHJxTLXfzjev-Lpdizmq4ZQBoyWxpqaSlv6cE1krE4JDfWBPl95ZUO59DbtoXZdujXM80ZRe1I5GplSTk=w660-h62)

*OBS: Sempre baixe a Wallet para um local seguro. Certifique-se de que apenas usuários autorizados tenham acesso a esses arquivos.*

Você pode baixar o SQLDeveloper direto no site da Oracle usando o link -> [Oracle SQL Developer Downloads](https://www.oracle.com/database/sqldeveloper/technologies/download/) . (Certifique-se de sempre usar a versão mais recente do Developer para maior segurança)

Agora vamos abrir o SQLDeveloper e clicar no botão com símbolo "+" em verde, agora devemos passar a credencial do user ADMIN que foi configurado no provisionamento do ambiente juntamente com a senha. Em "Tipo de conexão" devemos selecionar a opção "Wallet do Cloud" e abaixo teremos uma opção "Procurar" a qual devemos selecionar o arquivo .zip da wallet que baixamos no passo anterior. Após selecionar o arquivo, na opção "serviço" já deve aparecer para selecionar os tipos de serviços que temos disponível para uso e que foram lidos de dentro da Wallet, entre eles High, low, Medium, tp e tpurgent, selecione Low para teste.

Importante lembrar que não é necessário extrair o zip da Wallet.

Após realizar todos os ajustes, use o botão "Testar" para realizar teste de conexão. Se tudo estiver correto teremos a mensagem "Status: Com Sucesso" na tela abaixo:

Dessa forma você pode salvar a conexão para uso posterior ou conectar imediatamente.

Abaixo a imagem de como deve se assemelhar a sua conexão.

![](https://blogger.googleusercontent.com/img/a/AVvXsEhMf-4iSEFdx44dKKpUsBxoTKjyM3ZGL0KV904QnmF-aaONb22xetBkwdLWvD__R8W139tJ_9r_dDWW39mSpds_EvXiXw0UnVgUEVVwtDLrdX36JrVw_zAnglDGHj-gD0I5nWqaju_mViF-ZVavmizYji4qO55rkAGFuG1EOiVxzVDbAdve1go6xZuIwDzW=w659-h406)

2 - Como acessar o ambiente fazendo uso de uma string de conexão segura:

Voltemos para a console da OCI e vamos acessar novamente o mesmo menu onde fizemos o download da Wallet, vamos acessar o menu "Database Connections" na pagina do banco de dados:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgADOgtwGU6jTPIgxb8zNP1szd_Y0CCnoFS63cmznQZUTD_-UdW_OV1yRwFJyva8t7rC-m2coZpwNmuCx2CxARolPiDGp8648Mp3cIgOXd01ZXW7YWls_HPRWDI2w0Yng9RuSYVn_RRGNymX4Z_UmtHgrBZRtERBsfZsEnuDNCuK2gaHnXV_1AVW8Vz1d98=w664-h189)

Role a tela para baixo, após clicar em "Database connections" e verá que temos uma seção "Connection Strings", copie o conteúdo do TNS Name "atpdb_low" clicando nos 3 pontos a frente da conexão e cole em bloco de notas para uso posterior:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgqRPLzG0OTGPRWcwMDylXUO6d6wr2TM-Zfcjq2vCkQqQrV7eeOGY_C36mpVug5Og8r368lsAZbxV20P14_fl1Hb-BS5miPcL_ohJA7wI6MjqmW3qjADjrDhahP6SohXv5leRZSP1iVZKSusml-8WeJhMFyGLQIeWFNmElAeRimmMjEKgozPnzbXrt7vRbl=w667-h302)

Vamos realizar um ajuste no ACL e mTLS para garantir o acesso ao ambiente e que não haja bloqueios:

Nesse ponto vamos desabilitar o mTLS ou mutual (mTLS). Aplicações que usam o driver JDBC Thin suportam autenticação TLS e TLS mutual (mTLS). Usar autenticação mTLS requer que você forneça credenciais do banco de dados Oracle, incluindo a Wallet Oracle ou arquivos Java KeyStore (JKS) ao se conectar ao banco de dados.

Nesse caso como vamos realizar um teste e não temos uma aplicação para realizar a conexão vamos desabilitar o mTLS, criar uma regra no Access Control List que irá controlar o acesso deixando apenas conexões do nosso IP realizar a autenticação usando apenas o user, senha e a string JDBC modificada.

Importante lembrar que essa não é uma maneira segura de acesso, sempre use o mTLS. Nesse caso usaremos apenas o TLS (Transport Layer Security) que se enquadra nas seguintes configurações de rede:

- Acesso apenas por endpoint privado: configuração de rede com um endpoint privado
- Acesso seguro apenas de IPs e VCNs permitidos: configuração com uma Lista de Controle de Acesso (ACL)
- Se o seu Banco de Dados Autonomous AI estiver em um endpoint público sem nenhuma ACL, você pode adicionar 0.0.0.0/0 como seu CIDR no ACL e habilitar a autenticação TLS (A qual vamos usar). Adicionar 0.0.0.0/0 como seu CIDR no ACL é idêntico a ter seu Banco de Dados Autonomous AI em um endpoint público sem ACL.

Na tela inicial do ambiente vamos habilitar o ACL, clicando na opção "Edit":

![](https://blogger.googleusercontent.com/img/a/AVvXsEj0YRNfdtnWGKKHQDIzaiTG6XIPXfaVHomAXsdvRSy1_TjOgaAqQieFPdIr_BENzlBp5u7p19dF5gB8UaVcBCdaQmitKDhttPTdbs6KMMoREXMekcoLoZyzGEzrgh99VyLRCAkXPV1KTt1GUZVpAb0ubVUa11KEUhDk4WYnpOJlhTt4NJoIIiyC1zlUVcWE=w667-h457)

Agora vamos usar a opção "Add my IP Address" para adicionarmos o IP da nossa máquina para liberar o acesso via Access Control List, habilite a opção e clique em "Save":

![](https://blogger.googleusercontent.com/img/a/AVvXsEhtiHCXdL-7Q_kwRfnrOBtglhyGx-u7hUk-5kQ2lOfCyZu_Luct60RAzFFY9H90rYTNYKKSyIo9I7sSYwhWPA-RZ5ktkOLlY4-oh9bWLoEea1TcdPhlLWn5aroQr2PBofGxjlXbaoVrt-gbK-dpnYtkRYxmPiodhSsZmInsE0-VKWIkXUxx1tJKiRXPb9JU=w668-h363)

A alteração pode demorar alguns minutos, aguarde o Banco de Dados mudar o status de Updating para Available e agora devemos desativar o mTLS clicando na opção "edit" fazendo uso apenas do TLS:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjZy5TJi55PBMIp8x0WHHDm2f__IPCW9aj95W7-36-WYr58V3N1alUqotsWfRuNio-FeHDJIh3AM0qUI7gC_Eig64-mxE8KIkaYzhzl2eITNcjmIee-O6gmh8wdTc6C8wqHCxaiVdMS5R1qMEVa5Xsr-TGRA7j5uxN1K4ekdjJ1GG35VNXTd5xAF0-7dxW7=w663-h249)

Desabilite a flag e clique em "Save":

![](https://blogger.googleusercontent.com/img/a/AVvXsEgeZJAkT-pMQ8gL-Lni4HkuEa3rJT1vjkzzgz_eVQA8o15L5q4vHSu3F9bUtspcjjhbfsOziKcEEtMdx2_56zfKTXlKlS_C8kCq-fhAY6tI2_Hba3jBmmuyYGZSLYhNSgc4fc_aDzbiJE253tMzQH7sfRsB34GZIfY-mY1kUANgVbcLzW3FpufNZxKHigV-=w663-h334)

Nossa configuração ficará assim :

ACL - Enabled (Com o IP da nossa máquina)

mTLS - Not Required (Com a flag desabilitada)

![](https://blogger.googleusercontent.com/img/a/AVvXsEiZKd1FDnuDmAknftrtl6ABLo3IxfZmdJr_iuh4Tl4H0lgeneWKML9-93uw1gL7yhngyycsGCjYBOYZq-hY6aenB8uJ-cg_cqMpAc9t-5nNvCvjfonJnkLFFl85vD9HGn6elXleJJVh_FBdvfON71v6XhQEZjQT5e8X7HgaPto04z_tNt_Hseblj9cnFCdO=w664-h251)

Agora devemos voltar ao SQLDeveloper e configurar a conexão, vamos colocar a entrada do TNS que copiamos para o bloco de notas no passo anterior ao selecionar a opção Tipo de conexão "JDBC personalizado", adicionado "jdbc:oracle:thin:@" no começo da string copiada como mostrado abaixo :

![](https://blogger.googleusercontent.com/img/a/AVvXsEiUgroQynxJFFEcBIBg8X27RutHarE0BvSd7TZjE-1Mz5WMzg3PvPNek6NRnlL55qs6Ub-O8kRWYfbGdkIRBVbW48rr_hoHUXnxTiXEtEjUFbNjN5rI7z1R9lnGFC5O6ol21IOStePki1WuPphsHXUhPX77UGzlpyPChrpMzO9kknWZfrv_wEA6VXRdukh0=w668-h416)

Conclusão:

O post cobre os seguintes tópicos:

1- Como criar uma conta OCI Free Tier

2- Como criar um Compartment para separar recursos na Cloud OCI

3- Como criar um Banco Autonomous AI 26i

4- Como Conectar ao ambiente usando Wallet

5- Como Conectar ao ambiente usando TNS Name

6- Como Gerenciar acesso fazendo uso de ACLs

Espero que esse material ajude com mais uma ferramenta útil no dia a dia. Caso tenha alguma dúvida ou sugestão de postagem, deixo aqui meu E-mail - pedrohvido@gmail.com para contato.

Nos vemos no próximo post!
