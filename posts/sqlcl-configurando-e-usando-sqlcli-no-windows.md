---
title: Sqlcl - Configurando e usando sqlcli no Windows
date: 2026-04-12
tech: Oracle
topic: Ferramentas
summary: Abaixo vou ilustrar como e onde baixar, instalar e importar sua primeira conexão na finalidade de ajudar quem está precisando de uma ferramenta poderosa para...
---

Olá Pessoal, olha eu aqui novamente para mostrar uma ferramenta que salva vidas e otimiza o uso do MOBA (eu uso o MOBA) e de qualquer outra ferramenta que consigamos abrir um cmd para realizar as atividades diárias, pode ser usado no cmd do próprio Windows caso não queira usar o MOBA. Com ela você pode importar todas as suas conexões Oracle Database do Developer para usar de maneira mais ágil, estamos falando do sqlcl.

Abaixo vou ilustrar como e onde baixar, instalar e importar sua primeira conexão na finalidade de ajudar quem está precisando de uma ferramenta poderosa para concentrar suas conexões e acessar múltiplos ambientes em questões de minutos.

Vamos lá..

Primeiro, devemos baixar a versão mais atual do sqlcl e do jdk para não termos problemas de compatibilidade.

Link Sqlcl 25 -> [Downloading and Installing SQLcl](https://docs.oracle.com/en/database/oracle/apex/24.2/aeadm/downloading-and-installing-sqlcl.html) (Oracle Official Site)

Link JDK -> [Java Downloads | Oracle](https://www.oracle.com/java/technologies/downloads/#jdk25-windows) (Oracle Official Site)

*Baixe a versão x64 Installer ou x64 MSI Installer

***Obs: Quanto ao Java e SQL, recomendo baixar sempre a última disponível, assim você evita futuros problemas.***

Descompacte o arquivo do sqlcl e coloque em uma pasta de sua escolha, no meu caso, movi para o C:

Instale o JDK, se tudo der certo ele estará no diretório : C:\Program Files\Java\jdk-25, e caso já tenha instalado, salve o caminho para uso futuro nesse post.

Agora devemos configurar as variáveis de ambiente para o funcionamento correto da ferramenta.

Para acessar as variáveis de ambiente do Sistema deve clicar com botão direito no Meu computador > Propriedades> Configurações avançadas de sistema> Variáveis de ambiente.

Nesse ponto temos Variáveis de Usuário e Variáveis de Sistema, iremos realizar as devidas modificações na de Sistema.

Vamos primeiramente criar a variável JAVA_HOME apontando para "C:\Program Files\Java\jdk-25" referente ao JDK que instalamos.

Depois vamos criar a variável JDK_JAVA_OPITONS para evitar problemas de acesso que podem ou não ocorrer ao acessar as libs, essa variável vai receber o valor "--enable-native-access=ALL-UNNAMED"

![](https://blogger.googleusercontent.com/img/a/AVvXsEgHmt_dyGo_3s9MoBpbX0cjMPGonqisV_cEtZ0XkohdrYHiZ8Ik3vhe4lWYep2yJNCo18ngebw0IAv6vqfG_He7aOZZk2iboORHlId1_dgw6-R3y-awMkKTB_SdKRC_xXtizwDphVuN0alyXs-9JKrDJGaPrCQ3cq2qn18TbZq1LKJ_2WH5Pb27HMOosye3=w530-h300)

*Exemplo do Warning que pode ocorrer sem a variável JDK_JAVA_OPTION*![](https://blogger.googleusercontent.com/img/a/AVvXsEgo3wZinUB2mppHeLY2r_vcjbSlJOhLy-2M5Dr7HcyLgFAgEwPqrxZknaqv9IPbPE9Qflgmv3ZDYJQHXhhcCHj77YSuKzicAuIBsCQk5frX5r8d1m8vwmxcCdKO5ikUzHP68I0gj1s_BzozoT3UVwXJ_ir7attHfoB-RJK36zRm5GMh2ry8QdfnaxgMSQTc=w630-h283)

Agora vamos configurar o binário do sqlcl baixado na variável PATH da seção Variáveis de Sistema e adicionar também o JAVA, similar ao passo anterior.

![](https://blogger.googleusercontent.com/img/a/AVvXsEjp04tEc9uppA_MOpeEawI6LpkGT4CbqLh_mIAZN9eJttuhQob_BBV0Mm6SBIlH8pJTY5W7VsBJrC-GFK59TVCVxloOj0tkr4tI2cPAae5uoJSbXyq7l7wMYdX3gbZ6NzZR75SQ_JU43OlxBEyUkZq3uMpiKzRoHOodzTcwaDcuBCQucVSeBedpWjUq27WA=w368-h407)

Feito tudo isso, abra o Moba, no canto superior esquerdo, vai abrir uma nova tela onde vamos na seção "Shell", haverá um menu dropDown onde devemos escolher entre os diversos prompts disponíveis e iremos usar o "cmd". Clique em OK e no canto lateral esquerdo deve aparecer uma sessão pré-definida configurada como o cmd. Agora podemos testar se o sqlcl foi configurado corretamente usando o comando "sql /nolog":

*Criando cmd*

![](https://blogger.googleusercontent.com/img/a/AVvXsEiKo3FnMlV-gtZfHbRKRIzHeQg7QH0gCon1q4Pj-yGrU0JXAMbYN52piv1WIHaSkdW6lfBAF6eI0_uz0KZlATXcqnsZViJGCwnWxKm4bU4Sk-Mcuau6VBbYA2iMRGmQugSyqx0uD5clNwOlxTZGJs9qQ-BZf7vrI6Rcyl2W7EZzqHJ9wQ29XfDHuun4qBlW=w575-h339)

*Testando sqlcl*

![](https://blogger.googleusercontent.com/img/a/AVvXsEiWhvnRrPi8naqo_vxe7OyfRcmS4DOXvLryxQ1gRzfIjHTlMeM4Rmk0ZFtWiW5WSaLfCJjobMdzWlbca4lHAw6g41cRAn6SimpRA3vfFYXMQA2oJr9aDttxCZJRchx1DivkHMar0p5RI73FofBpt4peCivbJCpZhfE1HiLx4X_uxPfB-dXpuW167260saaE=w606-h356)

Agora que validamos que o sqlcl está funcionando, podemos realizar o export das nossas conexões no SqlDeveloper usando o método de criptografia para exportar a conexão com senha e importar no sqlcl para teste:

Ponto do export no Developer onde setamos a senha para exportar a conexão com senha, coloque uma senha nos dois campos diferente de qualquer senha de banco em ambos os campos, garanta que em ambos os campos seja posta a mesma senha. No meu caso eu usei a senha 123456789 apenas para caráter de teste mas você pode escolher qualquer senha nesse ponto.

![](https://blogger.googleusercontent.com/img/a/AVvXsEidJURPgwNFL8DDbBKjsnD0Zk65jmBFV0Hqbvs7PoDoKFYJVbB42tqq3SEbai6j-Zq0pVmNUShTjSeTDWCOf008AknuzYOuyce2S4xd0PmvFv9ITzsI8wuoUs0ugd-J-Z1BPzGhF-9QcJTzLeY2xiEHaeskrpBwyIf71s3iZ18cOg42b4lRd8Cnyjmb4J9s=w531-h401)

Com o arquivo gerado, agora vamos importar no sqlcl, abra uma nova sessão do cmd, e acesse o sqlcl - "sql /nolog", com o comando "secret" vamos guardar a senha e realizar o import:

Comando para salvar a senha : secret set passwd 123456789;

Aqui podemos ter várias senhas para vários arquivos, então se precisar importar outro json com outra senha basta apenas trocar a palavra passe "passwd" para outra de sua escolha e importar uma nova senha.

Após importar a senha deve aparecer uma mensagem de senha criada e agora podemos importar o arquivo json exportado passando o passwd como parâmetro:

Comando de import do json:

cm import -KEY passwd -d REPLACE C:\Users\pcvido\Documents\Teste.json

![](https://blogger.googleusercontent.com/img/a/AVvXsEi0DkksXh4pGDeGw2zwNjIuePeaDSomo0NZDOwb1KfTCTXm6Ob5LklSf1ifYbNb-QZtldbNvc9-SXNsm8hERWea5H_AyE0upkJiDdCIb43VYnVUUNWDmzVJ52RrYu6ySRAtVS2X5V28A-IC5pHZt-sRjXZO6diCMkjTKEiVWfvgelCfFGARPZxVKlDJTJLo=w623-h224)

A título de informação podemos ou não usar o "-d REPLACE" para sobrescrever conexões já existentes mas uma maneira mais efetiva de evitar lixo na pasta onde as conexões são encriptadas e salvas é acessar a pasta e sempre apagar todas as conexões antes de qualquer import, assim você sempre garante um import limpo e sem erros de conexões ou conexões duplicadas.

O caminho onde o sqlcl salva as conexões:

C:\Users\<User>\AppData\Roaming\DBTools\connections

![](https://blogger.googleusercontent.com/img/a/AVvXsEiUT1Kr3AoBZfxxKSPu8Y4v8gaGSqjUmK4jKnIM_QNP2cTVQ54JySUwn7kof9thyAKYZclswviSo68gOMwWKa9Lard3Teg4CKoqqHVJsVmEz7s7litLKv89OdQohJeB6OJmGJxjVltRCtn1K6M7ppeBORCn08m9rZuD0VGGI1BalB0oOYRN1Hx2R-XCZPCD=w598-h370)

Agora que fizemos o import, chegou a hora de testar a conexão importada, e no caso de termos muitas conexões importadas fica complicado de lembrar todos os nomes e dessa forma o comando abaixo vai ajudar a buscar por iniciais ou nomes parciais em meio a tantas conexões:

Comando para buscar entre as conexões: echo cm list -flat | sql -nolog | findstr /i <string>

Após achar a conexão desejada, use "sql -name <nome_conexão >" você pode também fazer chamadas de scripts junto a string de conexão informada "@<script>" ao final da string acima.

![](https://blogger.googleusercontent.com/img/a/AVvXsEhpBGuE9A0vpkQd0B8C9YEXO_9e5uCCvw4kZlncIew9je2CmEe7ECz66nEbmJSV-VgZMMrwWmhNp33ogZNbXfabQ8BOhxrBMJ4V1VUnrUS7io9H08S9I766FjY_k6mk_xyuOJjBJ2S_lAYEzRc-P33IIxShZ7R9569f4jHKL9pX-qGbmUyWpou6Vx2FoQws=w617-h260)

Você também pode usar seus scripts para ter suas ferramentas prontas para usar assim que conectar em um banco sem a necessidade de configurar o caminho dos scripts a cada login. Configurando a variável de ambiente SQLPATH nas variáveis de ambiente de sistema, feito isso você vai conseguir chamar seus scripts com @, e isso facilita muito na hora de executar tarefas diárias.

![](https://blogger.googleusercontent.com/img/a/AVvXsEhlyuJwMz4-2dGOYU1J9Ohdlq576IlwfKVf7c4HnF4vNMezuqibdlxY_WlreYTRsDqweza_1jd4Ss3DEstGnLc-u9RJxEAhAyOz82D0Fng27lh2PZD35csVTUy5RA_45zSwlX4XpK8MkgsBF_S50bDWwoFOYJ5smjv8X5Id8bhP6qtFtiqNFvFKEdRKdOYK=w486-h296)

O Sqlcl é uma ferramenta muito poderosa com vários comandos embutidos que facilitam na hora de executar tarefas de banco e dessa forma abaixo deixo um link de referência que foi usado na construção dessa postagem para quem quiser se aprofundar em tudo que essa ferramenta pode agregar no seu dia a dia de trabalho.

Conclusão:

- Como configurar o Sqlcl no Windows
- Como Configurar o MOBAXterm para usar o Sqlcl
- Como importar conexões do SQLDeveloper para o Sqlcl
- Como gerenciar conexões no Sqlcl
- Configurando SQLPATH no Windows

Material de apoio:

-  [Working with Oracle SQLcl](https://docs.oracle.com/en/database/oracle/sql-developer-command-line/19.2/sqcug/working-sqlcl.html)

Por hoje é isso pessoal, espero que esse conteúdo ajude de alguma forma e caso tenham alguma dúvida podem deixar aqui nos comentários ou me mandar via E-mail com Título da postagem, meu E-mail para envio de dúvidas e sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!!
