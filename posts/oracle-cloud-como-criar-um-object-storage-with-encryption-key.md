---
title: Oracle Cloud - Como criar um Object Storage With Encryption Key
date: 2026-04-11
tech: Oracle
topic: Cloud
summary: O Oracle Cloud Infrastructure (OCI) Object Storage é uma solução de armazenamento escalável, durável e de baixo custo, projetada para lidar com qualquer tipo de...
draft: true
---

Olá Pessoal, nesse post vamos falar sobre Object Storage, e como criar e começar a usar.

O Oracle Cloud Infrastructure (OCI) Object Storage é uma solução de armazenamento escalável, durável e de baixo custo, projetada para lidar com qualquer tipo de dados. Oferece durabilidade e pode ser escalado para uma capacidade quase ilimitada, tornando-o ideal para armazenar grandes quantidades de dados não estruturados.

Agora que sabemos o que é um Object Storage, vamos criar um para importar arquivos, como Imagens, documentos textos, planilhas, salvar dumps e etc.

1- Acessar a Oracle Cloud Console :

![](https://blogger.googleusercontent.com/img/a/AVvXsEi7nhISRpBVIV_rbO-Flf4aIg9soL0exu0e6QaT53XM2rc_p-_bX3wcr2nifcVboAbnmUmNx32dEqe02AxaRzodv90Tf87G63EHtbOd_bD_sLz8_dlqzrcELvIBY9XMuF0Y9qgKzJ4O3vHe13jchORMTZOMO3qdpznFgPA6L2mE1WuzIMlwdQKL1I1mYJmC=w684-h318)

Na tela inicial da Console, clique no menu de Hamburger que se encontra no canto superior esquerdo, depois clique em Storage, e na coluna "Object Storage & Archive Storage" selecione a opção "Buckets":

![](https://blogger.googleusercontent.com/img/a/AVvXsEgzbRJSnRb42oqsV6d8aVXjl8-iQTaCTxTx7WS2Y6P3lUjstnFlUr-G3EtMW7EN6ihzYMRlcWM6X5UAK-fsGcKc2lUqFPRKv8LYlx7jcJcPZ_oYH1k0I-wU2hmCUhYuZ-iWx75lO6KChKRgxYhbHJscVb34NojTGegykkQpLJmfhwBLI_i8cEqi6AvUt6_m=w674-h238)

Na tela dos buckets, vamos selecionar o compartment que desejamos criar o nosso Object Storage e clicar no Botão "Create Bucket" :

![](https://blogger.googleusercontent.com/img/a/AVvXsEjRleKReN1PxLCkEY2zCOqkwM2otB0OcmZihmSqWvGZug4zS_yomdzzW9DnsH-Z3_4g24ea8xaTSRfG_RwPcQ7iR6bp99KcZNaGRjZco-F1dTSNx5xKsbrrrdEq6bFSodgzBYO3EAzyOX-fxnBL3DGOalkloNuLsr-AxhAoBMwFFHpOBT0DPu8qVATMKxZZ=w670-h218)

Agora, devemos dar um nome para o nosso Object Storage e definir o tipo dele, se será Standard ou Archive:

- Modo Standard ou Padrão: é a primeira camada de armazenamento padrão usada para dados de serviço do serviço Object Storage. Use esta camada para armazenar dados que exijam acesso rápido e imediato. No entanto, os buckets Padrão oferecem uma opção para designar e fazer upload de objetos para diferentes camadas de armazenamento (Acesso Não Frequente e Arquivo Compactado) enquanto permanecem no bucket Padrão.

Modo Archive ou Arquivamento: é a camada de armazenamento padrão usada para dados do serviço Archive Storage. Use a camada Arquivo Compactado para armazenar dados que exigem longos períodos de retenção, mas não acesso imediato. Os dados arquivados devem ser restaurados para que fiquem acessíveis.

No nosso caso vamos escolher o modo Padrão.

Os próximos itens de configuração que temos na tela de criação do Bucket são:

-  Enable Auto-tiering: Automaticamente move arquivos que não são acessados frequentemente entre as camadas (Acesso Não Frequente e Arquivo Compactado) assim reduzindo o custo.
- Enable object versioning: Cria versões do objeto toda vez que o objeto for alterado ou excluído.
- Emit object events: Emite eventos toda vez que houver uma alteração no objeto.
- Uncommitted multipart uploads cleanup: Cria uma regra de ciclo de vida que exclui automaticamente todos os uploads em várias partes não confirmados após 7 dias.

Para as features acima, não vamos ativar nenhuma, mas são funções que beneficiam o ciclo de vida e o gerenciamento do Bucket.

O último ponto é o tipo de criptografia que devemos usar para acessar o nosso bucket, temos duas opções:

- Encrypt using Oracle Managed keys: Selecione para criptografar seu bucket usando chaves gerenciadas pela Oracle.
- Encrypt using customer-managed keys: Selecione para criptografar seu bucket com suas próprias chaves. Selecione o compartimento do Vault e o Vault que contêm a chave mestre de criptografia a ser usada. Selecione também o compartimento da chave de criptografia principal e a chave de criptografia principal.

Para criptografia vamos usar a primeira opção, encriptar usando as chaves da Oracle.

Nossa configuração do bucket ficará assim :

![](https://blogger.googleusercontent.com/img/a/AVvXsEhZG801LG3k-d2E_lpmNExpQ8zUdm1voU5UDYE3ZpJ2RbBmnkPgsRlle0B0ey39djbCcEkf59GSMzhin6q6HAv600O-_QAcNg2yL-BrvcfBVes5ClNXqULdKsrAxw0nbOd8qfXkfmQxjUr0XVpPYhe1l1eZ4_fPgoQ1rr9KuGqrpUwokbI3KF3jdCe751Zb=w670-h289)

Agora já podemos ver o nosso Bucket "bucket_TESTE" criado:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgF0hUzfhy0sT3kPGQ3xmhQTOAtE42ZUfF5npMFwZT_g7Ra89DSBrwiW0aXADBWLV-t_QldaZTZ298N5mSz9UujvTBXSR94xRJdAfPagLuDEKEfEFbWTfTHssTdZg3g_95ETDmTXyoLjfgwuuxEELE2kdp-CPk_qHf41JXUckcjILzSbEugYscxqxwnqRpJ=w667-h198)

Agora que criamos o nosso bucket, vamos criar o vault para centralizar as chaves que protegem os dados e o acesso aos recursos.

2 - No menu de Hamburger no canto superior esquerdo, selecionar a opção "Identity & Security" e depois na coluna "Key Management" selecione a opção "Vault":

![](https://blogger.googleusercontent.com/img/a/AVvXsEjnUd8Nm6SlrW0BE5zQvdOtqKGhmAxV-x0lnJ7QAsjoAlHG0EN1L29TP_7T50oaO2gh07Q4ECMiYFCEQSfkINWbD5pqSVuIcG_68Mn0kSVPbmP6S3FU9Enx0pcTsdttS3zCgUzehCrC494bmWmEk-VWKHE8dpRVJ7w8txiQljl18dceX4U2fTXq09WlFK-H=w671-h239)

Clique em "Create Vault":

![](https://blogger.googleusercontent.com/img/a/AVvXsEiw8BmbNXPunBX3L9zhVV0SQgFlLW3SZ7AguQ8WBLbdFMEF-dLf0zMd5SNO7sU0ihIj6Do5VivuNnXryVtc4kt_ADwRRNkQ9OmqVEi_H0j1ATyILXIkjeTe5Q_kwWP23Rn5BijqdqOSRhpiRLRM7WOLqWyVEANrnBBLHh9M5CoIwlJqQtGNiVxBYeI9E44S=w667-h219)

Agora devemos selecionar o Compartment a qual queremos criar e colocar um nome para o nosso repositório:

![](https://blogger.googleusercontent.com/img/a/AVvXsEiWQfiCUgBtn7GR4BbzM1CWNkEyVLujvccIiwW-LL-c18C9W_wPPEbPecZhLWTwmCWuQwhUoOvp7vHSEjWRf2CfOk5Ql4BQKjgdyVOQb1MEJiVrsQNlnTtXK-3ho_VL6Q9XdWGBXrf6ZDELGMQhyo_KmXcV7VMdFaRtZ1ttgB6FbcEbGnXLvlDjJ6UwyO5q=w669-h290)

Vamos deixar a opção "Make it a virtual private vault" desabilitada, clique em "Create Vault":

OBS: A criação do Vault pode demorar alguns minutos, aguarde até que fique "Active":

![](https://blogger.googleusercontent.com/img/a/AVvXsEhn2a41NfJ2hdjGhIje4aT1MO6am22iOR3Zfa96UDvk4Gs0ja8Bo6oe7mmVMV9ukpT6WrhXSxhNM0CUjf9Ayfn6ASk0OX2PFzYE1YguF_cfV73eARSSozAjEvELzlRioPNfst-TPWSZtjD3PLez1JcDz7i2AOsOZfbp27BgTvdN71BE5ntPuM5QweP9gKbV=w673-h227)

Agora vamos criar a nova Master Encryption Key, selecione a aba "Master Encryption Key" e clique em create, abaixo as configurações da nossa Master Key.

OBS: Nessa tela podemos alterar entre diferentes tipos de algoritmos de criptografia, para esse exemplo vamos usar a configuracao abaixo.

![](https://blogger.googleusercontent.com/img/a/AVvXsEiTOE8wJ3p4ipEzW3xv4VFwetKV8uSonjfvsKiSyWaDcmUpCckz1Vjlyd95CrEEU_Hda8KForczeEmlw1tX7e5SEA9cghNzhDEfXFiw8bKMsR3LPzQXrGNySuoVzGwI6gnAHwb0QFuyXYUl5IeFg_5FCNZ00zguviy66Pa9ey1H79jxTqfpKUnSpyWeMnDw=w678-h256)

Após alguns minutos, a nossa chave foi criada :

![](https://blogger.googleusercontent.com/img/a/AVvXsEhgVu792hMLgN3P9s2U3LwKAY-FMvbV5jR7d9JMUt1aWw7Ne_H9vJICoQg9qv4-r_PelipMeeTrESQK0l3RiqlEyNsL0_YCPFtbP6IhYqrqqxOYCfUIXnCNKkJouGsKzLBy5IS8Cnx81ug1JZ4CslcmNordW4Bxz9PkHJhAiQU0PjXcEfj2HK6oqz-sAJi_=w667-h238)

-------------------------------------------------

Agora com a nossa Master Key, podemos criar uma Secret que usará essa Master Key para aumentar a segurança do nosso Bucket.

Novamente no menu de Hamburger, no canto superior esquerdo, selecione "Identity & Security" > "Secret Management":

![](https://blogger.googleusercontent.com/img/a/AVvXsEi2CLG_-4bB0SSZnvxajNhM4BZ9SRuk8mW67P7uVB9dAsHIenJAl51TKO14D2Fxk-0fGHXhLgWgNsCWHSc1Mja4cvVrvglGPRDn6H01XzWoN-H1HFac_hcMUBGxhopg3nwI9gh46eeXI7WpZf_NgAkdGB_ZskBZhVQmi-eLG4J3o_mgQt1mdSVghPfvBo1x=w662-h236)

Selecione o Compartment e o Vault a qual criamos anteriormente e clique em "Create Secret":

![](https://blogger.googleusercontent.com/img/a/AVvXsEg13WMgrwSzWDrhum1nH8EX0lQSBEA5tD7WmhEkpirzFa_yHbKEANpHdfqultqA5o47_bcOnQBPRgYlZgN6OGgIKtvoL026qm5WN0lEDUSG9jtdShsOjf_NTPq5SW-bt8pufyDX8Fu2QYlu2OO4TqB-_F7FcIR55TGQvmJsvupXtAQG6PCvzr2LfN5HEngf=w672-h292)

Nessa tela vamos configurar a nossa Secret onde temos os seguintes campos a serem preenchidos:

- Compartment:Comp_TESTE
- Name: Secret_TESTE
- Description: Secret for Object Storage Bucket
- Vault Compartment: Comp_TESTE
- Vault: Vault_TESTE
- Encryption Key Compartment: Comp_TESTE
- Encryption Key: key_TESTE
- Secret Generation:Automatic Secret Generation (Para que a geração da secret seja automática baseada nas políticas de tipo de geração de secrets)

Os demais campos vamos manter as informações pré-preenchidas.

A configuração ficará assim, clique em "Create Secret" :

![](https://blogger.googleusercontent.com/img/a/AVvXsEjTPLDnaE9iLKjhLg_SCZ10FQp6Ehsoy6xxRNk0hTVXzPmbiXP9t5MXvhKYTjrC9l_bIDQ1dWhFq7wSy3XYaAdKLLpZobcl1sFvk1yopF_eLW96lgHmWshg7xJyKOFHglnPXs5yOuMqHGoxcZpJUHTqZledGkz671ipWw9FLafGxgi81aRXq42Vf2dywjBx=w673-h297)

Após alguns minutos a nossa Secret estará criada :

![](https://blogger.googleusercontent.com/img/a/AVvXsEjw1K1NmXObAWO4AgbMz858nVmBQPJkfmG5TQ1RmSQ6XKgN4ejcKsfPC2JHZWo5WJCm8lWJCmYi2L4VYq5x3AxkiocqL0CavThUdkqGzEUEo997a9UxYPsMNdj45ocOLVKl9W22kmL5uob-Zbt3wTaWufWW0j0yoDoDVJGTsqtTyGpLZpohI03FJSMI_0c1=w673-h334)

Agora vamos voltar à nossa tela de buckets e configurar a nossa chave, no menu de hamburger, Storage > Object Storage & Archive Storage > Buckets:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgJ3wv9u14InMdEMC3lBDdGQ7vYCt2izhn_NYxlNRWnobdjmYHftwPvNF17PdXoS-bxDx6uSlc1nC_xGwZWxozm5BKE3593BDYPeTnfuz8vmCCoNr-_gNV-MRHvt1CNS7BP0bHSVEHjPImwA6BXOqTcpjB20Ur8fc0rLvW4a-33qnxDqBX7pyIP0ZuF6ztv=w662-h236)

Agora clique no Bucket criado "Bucket_TESTE" e no canto lateral direito na opção Encryption Key, selecione "Assign Key":

![](https://blogger.googleusercontent.com/img/a/AVvXsEi1XWjgfAgX_CuDmsvx0-ZVY82cCh2EiqnrhorxIev_6TUdafl6uwPgSCUuIsa6A4aRDTUd4Y4m5cYLKM3693PNyKaxyhQit7mSIhx-YJS_R6D6kPUkYiRK60-SSKeiCWOnsqdjC6RAKdUvIvD0uU0Vg2f8x7RDSpETlOYI3tK4ciAnulh5nMXy-Xijmmw2=w659-h270)

Agora preencha os campos "Vault" com o Vault que criamos anteriormente "Vault_TESTE" e o campo "Master encryption key" com a Master Key criada anteriormente "key_TESTE". Clique em "Assign Key".

![](https://blogger.googleusercontent.com/img/a/AVvXsEhMrnnsw7mASvC2s_XLLOpDqhBNi4w3chiDMPDSA8sVmvOlxDIsazbup00g5UVRuMR5cnJp33zGEFokJwXg6KRGLyEHCr18fH3n3JLBqqSgvi6FoHuww5I4u69P_WkcuiRDHjsJ964PFYxnMsJlFZUAVTKu7qirBkWqqSarfS3cLiZtr4DWNK-uwwskatzq=w660-h324)

sdsfs
