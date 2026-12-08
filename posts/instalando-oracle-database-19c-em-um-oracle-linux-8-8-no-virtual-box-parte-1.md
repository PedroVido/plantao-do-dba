---
title: Instalando Oracle Database 19c em um Oracle Linux 8.8 no Virtual Box - PARTE 1
date: 2024-08-18
tech: Oracle
topic: Administração
summary: Este material tem a finalidade de demonstrar como instalar o Oracle Linux 8.8 com as especificações mínimas para realizar a instalação do Oracle Database 19c Release 3.
---

Este material tem a finalidade de demonstrar como instalar o Oracle Linux 8.8 com as especificações mínimas para realizar a instalação do Oracle Database 19c Release 3.

Na Parte 1 vamos realizar as seguintes atividades:

- Criar uma VM no Virtual Box;
- Instalar o Oracle Linux 8.8 na VM criada;
- Realizar os ajustes necessários na VM e ORL8.8 para acessar via ssh;

Primeiramente deve ser feito o Download do Oracle Linux 8.8 (Full iso) no link abaixo, o mesmo tem um tamanho de 12GB:

[https://yum.oracle.com/oracle-linux-isos.html](https://yum.oracle.com/oracle-linux-isos.html)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi4WVemhb2hdvI1ED2mBLYSHEwjTjtezoldSFN1kBmy7NrnkJBUZnQp80QjL7pmOwGRT1j5uviWfSkDgGXsu_AfBvExsTJlzg6pnG2WmXiDyUFqV1vwa_AplHrC5bgIPdtexW_OMIhXEBdTUWK8wkB-7_xXnl6OYibiTJ5sEJDKyZ6qfOWYGJ2yrKJROufw/w493-h548/DOWNLOAD_ORL8.8.png)

Criando a VM:

Na tela Inicial do Virtual Box Clique em "Novo":

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjrAbFAEUkWN4I_j-0OJ5qemS-ijxm_LQhdfNYdkk6WXM4wLEh58gxJAMs7pkiI9VpuZV2t9fGEzZfjYPJ8EKn3Z-LJ8XGxJ7aRnMmZXt9OP6-SjurRgLPyTYHWuF5rYPlP4nmDfplaYNt6_Z_km7xlh8gVGg58tJ-Pe7mGITVH8jR8MsLl8R04WYP5Mk2V/w497-h62/PROVISIONANDO_VM_00.png)

Você será direcionado na tela abaixo onde na primeira sessão deve preencher o Nome da VM,

a pasta a qual os arquivos dela ficarão salvos (Recomendo deixar a padrão), E na Imagem ISO indicar o arquivo a qual foi baixado a ISO do Oracle Linux 8.8 no começo do post. Mais abaixo temos Tipo e Versão, essas informações são preenchidas automaticamente após informar o arquivo ISO do Linux.

Por último nesta sessão, marque a opção "Pular Instalação Desassistida" caso a mesma não esteja flegada.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi0YuLp09UY7yNDZBnnNxLJh_BtLUFW36Y0Toy4PITAFn3Pzr2Fzl2ntxAzh-QDPKjgj65zMe54jhOwG9lgOxiUpVZroFHyp5ec_4DlDrn6qQWooVDEh2q4qjhMnoehIvOGl95oLyyW7Kxqj4nZfxh8ji88Uc4TxvGVb01mVYW7lo8-jVGvzUPWtQ1Z-neK/w493-h343/PROVISIONANDO_VM_01.png)

Na Segunda Sessão - Hardware, como se trata de uma instalação mínima, vamos alterar a Memória base para 4096MB (4GB) e Processador em 1 CPU.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgP7hGazYx3K2cUA-OTNUIgvhmKK-651nk31D70Zm9A9FvtrA82B7jupL6b9b-7pYms3TrlPK-deKGq9lBwRdBZTdlY-oW3DIRpm3p5YZAkm9DFI9gZYITPJ3LLwX9i9qL5ztAp_GP3adZM-2BoQDL5mgNIosO2VZTtESOZVWoqOHXwPNeIYTqW17KIxGTr/w498-h347/PROVISIONANDO_VM_02.png)

Na última sessão - Disco Rígido, vamos criar a VM com 40GB do tipo VDI (VirtualBox Disk Image)

Conforme imagem abaixo.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgaG3-N2h7qbc_KyPsMtIJmC5RAvwnI3mjdHlt_6vAYD54x3rb_TaX26JkoqvvF69LjuYvq-E2gNMNVXVu4fq3Y9I5MX782bJJm_TmuknvfspNtavD93e-cA3lUXUYnLjfS8Y6xFSLaNmJVCRjuNN2httqrUOcDJ5gqSqcyWcfS-fVrNQx9YgphboiPrIOa/w491-h341/PROVISIONANDO_VM_03.png)

Após feito isso, clique em "Finalizar" e a VM será provisionada.

Instalando o Oracle Linux:

Agora que já temos a VM provisionada, vamos iniciar a mesma para começar a instalação:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhizRSPx-MPuqun9KfN4HFatLV_4d5-8lalSqsHoROTEMTybtXhsS02rAZiP65v2KlCJSMkDXen62YIVEpFaYqvRm3aMpEGtoFeyFm6xlaANSoWRf7p1dsZST2BoINScw0E79grIopLjN0dkC4HOhzoEDlXhbraPSFhRHXCdV6-1zVLMiu15kosG5Bdtb_b/w508-h359/INSTALANDO_LINUX_8.8_00.png)

Na tela de instalação, selecione a primeira opção e aperte "ENTER":

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi1vzO1_0Jo9hSyCG-LNE9P7LJDk8RDVXsCOY1gN3e09xMqqmX3sMqQ1-XynEQnun9Bya4CNrPJYgVW7tZnVaWbU-ohDuSer0X9EcHgz544zjFeR1W8g8HO0hD6HuBYWvzOIjSDa0fQr-rM_rSmMJYo3BiDu4AFwJBi-HzTIngujHGw37RaadOT6gw6P62x/w509-h422/INSTALANDO_LINUX_8.8_01.png)

Nesse momento a ISO será compilada e pode levar alguns minutos, aguarde até que a tela de seleção de idioma seja exibida, eu recomendo deixar em Inglês Americano pois todos os passos a seguir estarão em Inglês, após selecionar o idioma clique em "Continue".

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg_yAEmWM4x9niQ9WSs9RRJKSQS_VRWeE4tSaNnd_o9QKQrKi9xZ9QamkSdMAyGQ4uTdpBUxJikxPDOV7zqauN4aAtcX2FcppzHS3tULC5yPqEAnHm8UN7oMwZgOpwN9dn-irtRLn-zR8gSsBKhiw4EFaUWXHKFgD1TmI2xGSvVhAeT7_pwa59Vs-ZzMZIt/w512-h384/INSTALANDO_LINUX_8.8_02.png)

Na tela de Sumário de Instalação temos vários pontos para configurar.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiHDU3AszwB9YeDx3XzGgVIKrKu_wjpCZAaSp-voQ7uNY8C0rteDhA2ikkFZ0QXSjB5bqsFHwXFehcvI-s7IW7FB1V7R1JWjDejCUjdk2dEqV109tCGi7-HukJPaIBCXcA_NdU-2ZDE5dlOYdxjC2OGjNmiRMEd6SiKoW5M49s2ALUUZ16OU5SkVW_Nmzkm/w511-h380/INSTALANDO_LINUX_8.8_03.png)

O primeiro deles será INSTALLATION DESTINATION, clique nele pra realizarmos a distribuição dos 40GB alocados no provisionamento da VM. Na tela abaixo vamos selecionar o Disco, e em "Storage Configuration" vamos selecionar a opção Custom. Clique em "Done".

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhXgF5u_8lplreQSeA4EYAZVHLBdcbq_usIIItb8kjTL5YqqI27m20B34o8B2cwBFTYhBjkjM4fZoU32D81MTHmpfqlXCBO9qrTHc6v3EVaS59_jLJaXjPH20cSfrbayctJBSKEx3fV0sB5SQAo46fJIAGQf-awMSU2BxZnE-sgLe1nds1vlVvnm_2M6DdI/w516-h387/INSTALANDO_LINUX_8.8_04.png)

Nesta tela vamos criar dois Filesystems que posteriormente serão usados na Instalação do Oracle 19c,

Serão estes o /u01 e /u02. Para criar um novo FS, clique no símbolo + mantendo o Mount Point do tipo "Standard Partition".

O /u01 terá 15GB e o /u02 terá 10G, na criação do mount point podemos passar o valor em MegaBytes ou GigaBytes, apenas para a criação do /u01 vou criar em MB para demonstrar, utilize a medida que achar melhor.

Criação do /u01

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhHNoLQhOIfhZPMKk5MGoL6olNAr7-UXiXgRYjk9Af6iRjl3nNOGFTIGg3xbbjS6kvr7etmUVLhl8ZZqQzTI-5__ASeU56Ftq6HaDnGF3LnN59V0WVYfF3sAKSn1QasMR-jHo6UEQ69XJQdngAEnqHPtf69qmzZWN6xiIdo5aGyaqZe-b5Chuiul-K2mV93/w516-h385/INSTALANDO_LINUX_8.8_05.png)

Criação do /u02

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEibxjWp2TUMeDXIicBrgkQLFWLaDSex-39fNOziCejRc2piCU2T4a5S8peiWGvDq3mnpPrDySfLloq6KbMnvoYtSzl4BgfgPoysL0aRtsv6cG2b-7QSYsooi8ImNRWd4gf0wtIPP8RGmxguMFQdy0D2dGGa29HSV515KKxTp1wEoBVV58HNcPxwt_xT-snZ/w515-h383/INSTALANDO_LINUX_8.8_06.png)

Após criar os FileSystems acima devemos alocar algum espaço para os recursos computacionais do Linux em si, como o boot, swap, home, o barra (/) e var, abaixo os valores que usei em cada um deles.

Clique no símbolo +, certifique-se de que o mount Point será do tipo Standard Partition e use a caixa de seleção a frente do campo Mount Point para agilizar a alocação de espaço:

Criação do /

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg-UN5fiWsDog6UUYj4skkX7nqxVqNuq8DImV5srvpRheFErw4aIzgS67M9QruFvc0FbB9N2XSP8S4WCoN6Tle7Y_Ir-02SdBQwv2v_Jw_GWCptdVQmzXj1GtKRmNKRgfttNcq7lmRgk8ZwfYqiUHuoPtYimZZ4CSnzvWzIJn9Xqjz71LZmLOWg8HtZUY0k/w525-h392/INSTALANDO_LINUX_8.8_07.png)

Criação do /boot

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhfHAtQx8BYP-Y2Rmzw3PUPPRJTEb1Kp7IFqfM4CRq2mOnHwWDjPLKvisQqsiEDMhwHIZMWlROLobjXryy2dMxp0HJt0NoATsKQ7cidV64txT2S89VKiQIp7mnO-q_rsiOgVfRtmAa0R0JwcIjplQcQIWZsqPOCINjlYwxQ4_AqbqxM81t39neOb0y4M7nD/w523-h391/INSTALANDO_LINUX_8.8_08.png)

Criação do /home

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh4gdCgJRETvpL_o9pIKgV9u5y6sPvFbEAMkKN8VMUuHKXZ4O0mMQmfrwkWiQQP1_yLb4y-_Jyfflf8gXiJGVPu1U9W0K8MGNNTa7sOpTtvhyphenhyphengZk8r5G_6VBCzDPmai3MhTiYBUszzHGUtGsfT-bi7CISSO9EeTPdNq2nnELwCCo4R2j5FwpkOo_4wy1Ifb/w524-h393/INSTALANDO_LINUX_8.8_09.png)

Criação do /var

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgH2Zf_tSr5FMfhMdFgdUTCKqkuO597AA4ANlQkIvDkNNPRTajEuS_ZD8jo3XW8KSSGQVacNJ5TjPSKD69iu2V9QgdK3RdGe5nye2BGgocKnLLR-xF9FNwbk6VryaH2_XU-rEdrQiK8pGVGd3DTC1xf1jPbh7n17VPujQIoBuxCIPbS5Lrrb87t0BbpIowH/w523-h391/INSTALANDO_LINUX_8.8_10.png)

Criação da swap

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgJ_QYkLmDY0j8ONstr27KZV1-TtKhZe_jsEltZTJCs34FZo_w_c3f12YtS4svecvyyUX6TLORsBKUYb0maseryX4o0WBs1GvwTL6DiFkuA1tpRLiaf_xSiDRV5kbq5BoPXndD322__Jz4Y4eAwRTUEVfrfQgAbHAAGYXc2jdjN0tL6yG-VWstNCEjbAI78/w524-h390/INSTALANDO_LINUX_8.8_11.png)

Após criar todos, teremos a seguinte configuração, se estiver tudo correto, clique em "Done"

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgRkU7S3pPWRu_jst-icvBjzrhMoQ-XD5eXEqm2VUfBoIqWp0MXm95w3zcufK0BFG4Tl5MX3zz6cepMNREIE2N1fEA-wDS4UvwstMGbO-OFJ-WMNsi4FRc3gUfTMGG6z5gEOoz2FkCjJ8TdHzqJTzyjd4nAr5TlXxScqTGEQatTHXH9i93BA6RGVMigQH7v/w533-h409/INSTALANDO_LINUX_8.8_12.png)

Na próxima tela temos uma confirmação de todas as atividades que serão realizadas, Clique na opção "Accept Changes" para confirmar a criação dos File Systems e seremos redirecionados para a tela de Sumário de Instalação.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhjB7CyIFqLtWNamKC0UMqCRxTHVPtUsGMzRLu2dAonr-DbSqQfVDLerSvwAqkpMxUjuWw5VFsCk0QCnj0Qws-bROJ0_2Fzeq8hmQY2noKnc_ChTtNFtqaN7QYgfh1jQ-uQkPQ8NV2D3NBa1t37LJ44p63WV2z3iv6uW1vs11DBkKWOMEOKzSO-csyD1Qmb/w539-h403/INSTALANDO_LINUX_8.8_13.png)

O próximo a ser configurado é : NETWORK e HOSTNAME. Neste item iremos configurar uma interface de Rede com acesso a internet e criar um nome para o nosso servidor. Primeiro ative a interface na chave de seleção ON/OFF.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjve6PTiEWAy_vvO-yXHihDUr74mb73FGo8Fe9COHdX0nQ-fu8-CIIooFEXhmfJcg0c794mNyzGid3Mo1zWksx6jtTqD90l0-167-unSOIK7PP1fI2vPZ3UI762jqOJlORuB570RgFAUHORPkX9FZ5JUuwvhlSmdAshRitVJrcygUAy8FrSGY3WNFrVOkcA/w543-h406/INSTALANDO_LINUX_8.8_14.png)

Na tela Inicial de NETWORK e HOSTNAME vamos agora configurar o nome da nossa VM conforme imagem abaixo, após digitar o nome desejado, clique em Apply e o novo nome deve aparecer logo a frente no campo "Current host name". Após isso clique em "Done".

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiOTJ7ZcGuPQH-qK6pxIwb2UKPFjCTj-WMUDaNNRBJ3qMty7NlLjsF3ystMBp3RPJoSG1XddH1GqB5KgJ1C08GzJupPE8ChBl6J6LltPTGjyQDXEkXYKHMZCQW9QHs12w8-8RPCMw-MF-T6W9QoIIW5I3NAo-yKGgUUEUeD9LhCb0UMfjlNy0AxJOXzLcjd/w541-h434/INSTALANDO_LINUX_8.8_16.png)

Novamente seremos direcionados para a tela de Sumário de Instalação, onde vamos alterar o ROOT PASSWORD. Aqui é importante anotar essa senha pois o user root tem privilégios de super admin e será necessário executar alguns comandos como root durante a instalação do Oracle Database. Para esse teste usarei como senha a palavra "oracle".

Após escolher a sua senha, será necessário clicar 2x em "Done" para confirmar a escolha da senha.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhxmKNmeJxxRnUfpkDWQ53nYiZydu93_9PNFpWoCl1mefpTwltWHhzCQ22eX9eoeJGCl5ab0Xdjg48pg7C6E6E4L3G7B4e9vIboz_kG21oJYMzMvw1NxuI1J544H3FXBt0Atcp2Fnyq8OTHLVkKAMRz6y6p_bl0TA0zlBMJhkKQAG5uBH3q9eyYR66N4GxJ/w545-h405/INSTALANDO_LINUX_8.8_17.png)

O último item é - SOFTWARE SELECTION. Nele vamos selecionar a opção "Server with GUI", Essa opção habilita a interface gráfica do linux caso ainda não tenha familiaridade com a tela preta.

Caso deseje softwares adicionais, na parte direita da tela temos uma infinidade de softwares que podem ser adicionados a instalação, para este material não iremos instalar nada mais, isso pode ser feito também com o linux já instalado através do comando "yum". Após selecionar a opção "Server With GUI" clique em Done.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiptt769whV6lv6ZeZx0uO8JWg3lqyqe5dMrL2KZZqnw3_L5MNqQ9sUUJJAVqUQRjbBKlqKBqrzY8tMA7oKxqW6JfH2OBFFJ_vk1mSf6VtxKSjWIzHShjrUvpCmmRq6vEUgk3AA7ITG07pyzZeGWalDHJrevvnWclO9UDtZRHNC2uSdFLptmBM4Uf3mgLva/w548-h440/INSTALANDO_LINUX_8.8_18.png)

Após configurarmos todos os pontos acima não devemos mais ter alertas na tela de Sumário, dessa forma podemos iniciar a instalação clicando no botão "Begin Installation". Caso ainda tenha algum item em vermelho, corrija o mesmo e inicie a instalação.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEinQXwXUfamSFLlNo8s-LiqhsgbH8NSuiJ8VTbFGcEftQMjVVfRvKvmpeO4_v3fmUOExKLaY5H4M9vaBZOAAgV2L39EN28pLC-N_s0p8Jn7t0gaMXgnEiTuH2oSpAOaxEoE-a3fhNuUqn48lpSjANo0R6Zc1Y4jRwjV8UmF835SOokjEw38ZsMfNZEHPNeF/w548-h421/INSTALANDO_LINUX_8.8_19.png)

Com a instalação em andamento, aguarde até que seja necessário realizar o reboot ao fim da instalação.

Esse passo pode demorar algum tempo, importante acompanhar e aguardar.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEisjPUM6wR3GfygaAYKFcFQ5q0_YrUD0CCsex5kWzWTw_3rrCF3ZHsSi66mbitSqF9SHImPRSa-HzF8V-1QQvmbJs_W_g5zRMJDRY651dy2d8EIvbwdHOvP3zIhp2nyCzcp4aKwz2plBUzuTBsLQ6JKYOxwnNr64kJRehyphenhyphen0MFp6o-rJGEXFlwRxAYi_d4_z/w553-h425/INSTALANDO_LINUX_8.8_20.png)

Ao chegar nessa tela a instalação estará completa e será necessário rebotar a máquina clicando no botão "Reboot System".

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiXkxclym-ltIgrWqLkwMirS1iHVk_DR0YAsVzM1Zd7XQvfPbzpSde3dPqER4ri3YQ-SJC0uIwIjjDM1rLSp9i5M8BqSkGCAts662IQ5RRTXxw6rf389SugsV-Om26MnFwESYGfy6sDSlDBSv3MNaR4Ckj2KQntoZcrPMaE3FKiqNlqe2W91vNFWlg3iW6B/w552-h450/INSTALANDO_LINUX_8.8_21.png)

Ao iniciar o reboot será necessário selecionar o Oracle Linux Server na tela abaixo.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhP9x0pn27hs358KeCkT0aF7uGifRCm63YrM3_tNIllIwzjNcNQo9oHva4rR-U7oSl88kjr2-zpQIBgLjYtnru9VrkjqIfxb8XLxh0f-4_kZwDR5QB5MLHOKF-ynQWn4F8DRXVBLE-ISTl110T8LZ77czFqSJYNY8FuWdZImS6XNUDMLTvIKAC2IooDLTtj/w553-h418/INSTALANDO_LINUX_8.8_22.png)

Após a finalização do boot, chegaremos à tela de Setup Inicial onde devemos aceitar os termos de uso e podemos também criar um novo usuário. Vamos aceitar os termos e clicar em "Finish Installation".

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgztz1y61yXI3cMPZd1umrYTeIehp0jWDG-grfqNmC6rbkdmH1-mVeCrqZAB1cL-obafk2hy1GqLnBWKL1zG5xgj3TVQQ6rDwRE96lHSt6Fm25oVnvXXHxp8NLDKl0RZeCU_wBSduPm0H7LsuAgVS2xSHHVOBusFou-DHKIIufLIRL2KkL0uGiOUW5Ujk_b/w551-h427/INSTALANDO_LINUX_8.8_23.png)

Agora seremos direcionados para a tela de boas vindas, clique em "Next" até que seja necessário criar um novo usuário, no meu caso eu criei um nominal - "pedrovido" mas apenas para logar na interface gráfica. Após a configuração do SSH que será feito nos próximos tópicos faremos o login com o user root.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjTyRYh_UTB8W3w6x2Sjd_z44fpFEf-CPVH6VCnBBUynhW_ykE19HjMh6exWuHpQSENy9qRlF_TWtrIA9z0xQQNPPMpk0zTvjYbRyRgzyu7YWIBYtwRdGZhFpMoG_TP76mYAirdKFDGGqvk534Y5BTWsuKvefYNy4lx0X1pMaU8gP6AZjNH_AD4Sa8EEuMH/w549-h467/INSTALANDO_LINUX_8.8_24.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjqHR3lxj08DA8k1HSBZuKWxJkXHNv9OF-CG5a9vuC0ksHDB-QehCojPC7ghuDRIu4oKRPFnbm4TkoxmqCC0236KH6uKXmBjy5GafpAOdEszMXgw6NeRJxRhciL27LW6l-FCIWKKWJ-wvbk_NINd6DuW1kuK3z3EcRfCbkZkWZRIyDtKbMXumEzoTYUVkCB/w553-h470/INSTALANDO_LINUX_8.8_25.png)

Após isso o linux mostrará a área de trabalho e no canto superior esquerdo vamos clicar em "Activities" e depois em "Terminal".

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEibNGfGIdGkjhEuMB_f6-D_OZgFQBXbR8aH8dLwGwbGiVq9KDwBVrKeao3OERsd6HW9md5V25yflW8fhuZNcwyewDWbrq9Qa6ITwn3cRju6NwndvPrI4L6qfvFvr9qx2mQl8VXK0N2C3eKW2jcjQgFQXYs81OE_eGZmlVAFbku8FAup_sdoPIH25nEVUYe4/w554-h454/INSTALANDO_LINUX_8.8_26.png)

Ao abrir o terminal devemos logar com root para poder iniciar o serviço do OpenSSH.

A senha é aquela a qual configuramos durante a instalação.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjio5Rlrap4kJMYa2wN3mTyPaXPz6ry_YyqkOp_UeUyMi6aMbiAzLPLJJ464z-KBN7YnMxAkApwUQ-O55avUTVYd4nWTZpbHqeFFxfJ3rzPm3UeCozAILQBR8NdMzfK5JdKTa7ywbMAryLoG_viX9XiLLlfflpz9zY-X3lEIjAgVoVfOZPCzX32XX5QT3yV/w553-h442/LOGIN_ROOT.png)

Logado como root digite os seguintes comandos:

Comando para stop do Daemon do SSH:

systemctl stop sshd

Comando para o start do Daemon do SSH:

systemctl start sshd

Comando para verificar o status do Daemon do SSH:

systemctl status sshd

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjOTk9LstzowyDk_qR5yP_xRDJkjAhVCRcbSyeZchWhp0jIcEApNTkFZc6_YYMCIEPwOCtbItYeCKP0B1tFB5wQE5IfjN6yxCTaz-xLOyrNIEuQK26EFfOb4rK0g5-bc9drKpLttsCsGaBArgbZxdRbUO6KVQ6TUVMmM4xNZeLaAWLHFu2RXPJ2nzbrpw2V/w559-h419/START_SSH_DAEMON.png)

Agora vamos desativar e desabilitar o firewalld.

Desativar firewalld:

systemctl stop firewalld

Desativar firewalld:

systemctl disable firewalld

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjBIlLohFU7cIDXDfZeKQD29anhZZYaRKV73a1UuOqg1QPUm4dcPh295P-yQ6ZtPRG0X2hxMG508_OCcc7HMTJJDmzcqsRqt3YqH_fw5DNWdoh91PVhRK-pZarK0PqcBg5ND63B9mK5ZqDvndV-UEeOE6a17C2Asy0Fbv0_ZgfrURPEYQWMCn226T5OzxDc/w563-h461/INSTALANDO_LINUX_8.8_28.png)

Agora vamos criar uma nova interface de rede para realizar a conexão via ssh. Primeiro devemos ir na tela do Virtual box e acessar o gerenciador de rede e criar uma nova interface conforme abaixo.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh0h-_ifY2dGu4D8LPfbS_Xh_Ef1jebU9wc_s5hf5Fvkvu0EYYBr-4w8BmJF7LUV7-zogasH2a5QNr4_zeA95i0SbMPEuf268BuweUigUvZEpdH999LmtO4HNUDxatewYgcCRUGdXbSJc5w9hJSzM9NZZIZ6-23QL5a2dndnHgNY3zY4bu6Fb9u81YK3QXL/w568-h325/INSTALANDO_LINUX_8.8_29.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi0l-ksIcGv2kZ8VFY4ERsr_6IZF9qkNKur32CXRCM8ez_db2zS976zHoGPk7s0DD0F1lcaO5JPVT_8hW4psi__mIjo-gFFjps_5rVg2vTAk0AS3Oa8oAwWt0-O5MbMq6VFCK87n4RyLo5EwtTVqlplwPFqCkSzVOK3YeTYh8434Qm-LJBTDmeIvrD8PPak/w573-h467/INSTALANDO_LINUX_8.8_30.png)

Depois de criar a interface, nas configurações da VM vamos ativar uma nova placa de rede e vincular com a interface que acabamos de criar. Após isso vamos clicar em "OK".

Caso não consiga ativar o segundo adaptador de rede, desligue a VM, e faça o procedimento com a VM desligada, isso pode ser necessário em versões mais antigas do VirtualBox.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiXnQ9wy0gQ6KdYs1OvsADR8Z0fseAKz358rS-g69FM5uhBCnC8s2ixdcQKpnyhpKfdWu4CI_8A-5Q6yfKBkOLeDROXCCXENGt1rdVSJm-YlVo73LjRa2Q8TiD3Zxm6KTnfJL8IfIn1gDWJMB1Yo3OwjHHanWo7nwRmP8EuN-JjLrTjg7AdYIj0KWUDxfA5/w572-h402/INSTALANDO_LINUX_8.8_30.png)

Agora na interface gráfica da VM a nova placa de rede deve aparecer desconectada, clique na barra superior direita da tela e habilite a interface na chave ON/OFF. Caso ela não apareça, desligue a VM e ligue novamente.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiltgL6KNeOKNEkKxit6kMOg0Nkbi9xpXF5dNRl2RwO9hFqT01gU7052UO7dq06RdinIaXUCWsPoEjDvXoN62cmAJnUKiUR-10XLjzxPUfPlRNDsN4E4HVAA4qGCwrTg2fz2vasBQOK028sVr5ZA1FA738UBDG6gWXCI2JtdwuFH70yo_do31DuACqCJL96/w574-h405/INSTALANDO_LINUX_8.8_32.png)

Agora vamos configurar essa interface para acessarmos remotamente via SSH:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEin3ntSXa9ktYUrJnQ1SJDPE7ZWDkm69l9bgB1bYX6gNV__2yDWizAeVNOgi1n7DPpECC4CTH8DmEqByh2Du2kVVRaY6CIRS7OGUatPforypFnFftESQP0nLsJW4ou0wrYcGdhO99XURmc4pj8PahE2csemfzKTM1CqbcBv4_4Ga0uSzlTLOJOvOeJyXRmK/w576-h407/INSTALANDO_LINUX_8.8_33.png)

Marque as opções "Conectar automaticamente" e "Tornar disponível para outros usuários" e clique em Apply.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjdjvXF-6HU0Q_YUhhomQZv5ptZBc0LZxjJyVqw41KmjtkstSKVoMxtxytC4rZNImri1cxn7KwQ5gNPkPuxh5QXQNEPaKy33E5OnufPHHb1dvlsozUG_c9xskWymOfc2sTIaQoZ6cNUWsUdfLxClKudVBNJWfii9sy5Ifyp82XwjTaDaVWJWY0Krly0T4sa/w579-h411/INSTALANDO_LINUX_8.8_34.png)

Após isso já podemos conectar ao ambiente via alguma aplicação de ssh usando o ip configurado acima - 192.168.56.6 conforme abaixo. Como no Mac já temos o ssh configurado por padrão, realizei o teste direto do terminal do meu computador. Caso esteja usando o windows baixe uma ferramenta de conexão ssh como por exemplo o Putty ou MobaXterm.

Você precisará informar os seguintes campos para a conexão:

Username: root

ip: 192.168.56.6

Senha: Configurada na instalação do linux -> "oracle"

Porta: 22 *(Opcional)*

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgOilnXXKlX0tViKaezA5nZSCTNoZQF2Fe_nbGDmjlySJKiOI9LABCdKDudeRKbrISqZ2Ucp6ayv_3qf6yXts3evJYJCCYcu5a3t6wfaB0HYbiPENX66eSiCn6TI0VPqBJkDUrj1w8L5xCW2rTKjMMBIJWtBk2OztCMt_POaHIqssyVf0-YpGkxHv3IZqk7/w581-h366/ACESSANDO_LINUX_SSH_8.8_01.png)

Aqui concluímos a primeira parte da Instalação do Oracle Database 19c no Oracle Linux 8.

Na [PARTE 2](#post-instalando-oracle-database-19c-em-um-oracle-linux-8-8-no-virtual-box-parte-2) iniciaremos a instalação do Oracle Database 19c.

Caso exista alguma dúvida deixe nos comentários para que eu possa te ajudar.

Thanks,

Pedro Vido
