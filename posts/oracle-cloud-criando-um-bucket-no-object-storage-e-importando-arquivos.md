---
title: Oracle Cloud - Criando um Bucket no Object Storage e importando arquivos
date: 2026-04-12
tech: Oracle
topic: Cloud
summary: O Oracle Cloud Infrastructure (OCI) Object Storage é uma solução de armazenamento escalável, durável e de baixo custo, projetada para lidar com qualquer tipo de...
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

- Modo Archive ou Arquivamento: é a camada de armazenamento padrão usada para dados do serviço Archive Storage. Use a camada Arquivo Compactado para armazenar dados que exigem longos períodos de retenção, mas não acesso imediato. Os dados arquivados devem ser restaurados para que fiquem acessíveis.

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

Para criptografia vamos usar a primeira opção, usando as chaves de criptografia gerenciadas pela Oracle.

Nossa configuração do bucket ficará assim:

![](https://blogger.googleusercontent.com/img/a/AVvXsEhZG801LG3k-d2E_lpmNExpQ8zUdm1voU5UDYE3ZpJ2RbBmnkPgsRlle0B0ey39djbCcEkf59GSMzhin6q6HAv600O-_QAcNg2yL-BrvcfBVes5ClNXqULdKsrAxw0nbOd8qfXkfmQxjUr0XVpPYhe1l1eZ4_fPgoQ1rr9KuGqrpUwokbI3KF3jdCe751Zb=w670-h289)

Agora já podemos ver o nosso Bucket "bucket_TESTE" criado:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgF0hUzfhy0sT3kPGQ3xmhQTOAtE42ZUfF5npMFwZT_g7Ra89DSBrwiW0aXADBWLV-t_QldaZTZ298N5mSz9UujvTBXSR94xRJdAfPagLuDEKEfEFbWTfTHssTdZg3g_95ETDmTXyoLjfgwuuxEELE2kdp-CPk_qHf41JXUckcjILzSbEugYscxqxwnqRpJ=w667-h198)

Agora que criamos o nosso bucket, vamos importar um arquivo para nosso Bucket. No menu de Hamburger no canto superior esquerdo, "Object Storage & Archive Storage" > "Buckets" > Selecione o Bucket que criamos e depois a Aba "Objects" > "Upload Objects":

![](https://blogger.googleusercontent.com/img/a/AVvXsEi_MBfb5uKh3ncde2KtcJMRG0ZzHWHb01VQ5--wywV1Fcf9S83LkY-EXZt-EAw3TFcXD5H3aXEnW4dtjXyB3VW3cnxsoJlzUE5ab0IFFXnbF70s4EfPnJeAPW9l6CY1cy4wXU09DlJtQ5Jt0-yU91XraacmO6q8s4zWI-kWaUHgi28oYYwJHv-2T-kSqwsu=w679-h310)

Nessa tela damos um prefixo para o arquivo que vamos realizar o upload, pode ser usado o próprio nome do arquivo, o tipo de armazenamento (Standard, Infrequent Access ou Archive), podemos selecionar o tipo de checksum para validação do arquivo e podemos arrastar e soltar, ou abrir o explorador de arquivos para selecionar o arquivo desejado.

Vamos dar um nome de Teste, usar o Storage Tier Padrão e o checksum vamos deixar None e no bloco de notas vamos criar um arquivo Teste.txt na nossa máquina para fazer o upload:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgF8grHSsuW2L17JNyzwUOeiT9ea5hNZ9wDiqTmnBjLXzm8itMLEYPnSa1x39itP_BPcmmG2lc3Q1PavHBB3bkdaZqeFqR7XXnmsVddsEElxhMTFVj0j85IjaHbSRu2qYGPTZ9ZM_RdwZqY_Hr-zxnDzZ6M-MJ4YlGzqaHUwwF8RQdvPY68c97mtB_hyofE=w676-h294)

Vamos clicar em "Next" onde será mostrado um resumo do objeto e a característica do upload, e clique em "Upload Objects":

![](https://blogger.googleusercontent.com/img/a/AVvXsEhvxM5wCIuLIQebwjunfZ_liaMRbvJ4ioeE5JFYSykw6JWtHUQ_8zUbwTxdNi7PdNqZbWvW1Vg-rFNKw07bT7MhbbXzTfQH_hM1mYmbWOv3l01JQ2BhPsrzMXAbzNCCPa0uhXqdCoXVUurwdKFdvlR6eG1by-pCFGzvyeKdriPsFvAREvPKM4Tyk4ICU53X=w678-h297)

Podemos ver que o objeto foi carregado com sucesso. Agora vamos fechar essa tela e podemos ver que o arquivo foi carregado com sucesso, para o Object Storage. À frente do arquivo temos um botão onde podemos realizar o Download do arquivo, mudar o storage tier, renomear, encryptar entre outras opções.

![](https://blogger.googleusercontent.com/img/a/AVvXsEgRZ0cvfjNV9ikQMbgSeoPRIKgBVKZo0fMW-ekNpi3V6k9r2CFD2OM-vaMHWXxcEs4M9KzyNz9Tn5kC5N2pCCdvrwuKtMJBhmB8_p_tig9qOHWNjBiKS3MnLLGGkL7cg4io_8szr-mXIWOo2JD8ye8wAyhd-czj-lLx9Y2kYuY8PI64Aszbe4y-hCqncY90=w678-h318)

Conclusão:

- Como Criar um Bucket no Object Storage
- Como gerenciar o Storage tier e configurações de retenção e ciclo de vida do Bucket
- Como adicionar arquivos em um Bucket no Object Storage
- Como Configurar o ciclo de vida dos arquivos em bucket no Object Storage

Material de Apoio:

- [Object Storage | Oracle](https://www.oracle.com/cloud/storage/object-storage/)
- [Criando um Bucket de Armazenamento de Objetos](https://docs.oracle.com/pt-br/iaas/Content/Object/Tasks/managingbuckets_topic-To_create_a_bucket.htm)
- [Buckets do Armazenamento de Objetos](https://docs.oracle.com/pt-br/iaas/Content/Object/Tasks/managingbuckets.htm)

Agora temos um bucket no Object Storage para realizar uploads de arquivos, gerar dumps e arquivar dados.

Espero que esse material ajude no dia a dia atuando como DBA. Caso tenha alguma dúvida ou sugestão de postagem, deixo aqui meu E-mail - pedrohvido@gmail.com para contato.

Nos vemos no próximo post!
