---
title: Instalando Oracle Database 19c em um Oracle Linux 8.8 no Virtual Box - PARTE 2
date: 2024-09-10
tech: Oracle
topic: Administração
summary: Este material tem a finalidade de demonstrar como instalar o Oracle Linux 8.8 com as especificações mínimas para realizar a instalação do Oracle Database 19c Release 3.
---

Este material tem a finalidade de demonstrar como instalar o Oracle Linux 8.8 com as especificações mínimas para realizar a instalação do Oracle Database 19c Release 3.

Na Parte 2 vamos realizar as seguintes atividades:

- Configurar o ambiente para a instalação do Oracle Database;
- Instalar o Oracle Database 19c e criar um banco de dados Container;
- Criar um novo Disco no VirtualBox e um file system no Linux para a FRA;
- Realizar algumas validações e configurações no banco de dados criado;

Link para Download do Oracle Database 19c Release 3:

[https://www.oracle.com/database/technologies/oracle19c-linux-downloads.html](https://www.oracle.com/database/technologies/oracle19c-linux-downloads.html)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhiV5phY4Er9H39lx_gDQJoLFMadxYQOqqf2FpOq8B65XDitcY07sRUny5z8_DB9cH5f9f42vu3U-Jp7ZzOZ-URwOx7pdjhfPBXGD6SF0N5QOPXgyLf6blxEmnMwJ9izRzkpYw6ZafT5xc782eDvSI2R-3c5PQxJysHiNy-nFmC2hSXZtO1ama2KlsksSOO/w644-h304/ORACLE_BINARIO.png)

Configuração pré Instalação:

Primeiro vamos instalar o cd do VBOX na VM, assim poderemos criar uma pasta compartilhada com a VM para poder copiar o binário do oracle.

Com a VM desligada, vá em "Configurações" e depois em "Armazenamento". Selecione a "Controladora IDE" e na parte de baixo da tela clique no Disquete com símbolo de mais (+), selecione "Disco Óptico".

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjiLFb1aIw7Kvhd8qhkC4GamEH9rxqfwyyXwW1WnVjshyphenhyphen5w0ZIo_FMFOhbz9O7d19I-VTnxX9vW6cgdxex5N5fWWwYT9Gg2WBULutbX2IeNzAs42uMuB2wfE3d_YOR5g9PO4Qq9QNYKZTc2W3o3sU6fuKimokZNc7wY6xIj7vQ48bnh_rFwh7A5xIKoTkFy/w642-h455/V_BOX_00.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgeWwKskD34lBBBxikljc3gQZ5NERv9gQQgcu-sMsj_q556ZbNYawH2xyfvShX0lbWnJfuGpzR0vmHlOlQ_xYJBl2rZrBwyiqyG1ZNLmWLq6WWURUyH5NQxDV3obxLTM-7xJPHygnj64omy7MRxAIIQBTDjXV7Q8jlDi_CC985qebJm6eH56Yv9VogogMAv/w640-h540/V_BOX_001.png)

Agora selecione o "VBoxGuestAdditions.iso" e clique em "Escolher".

Agora clique em "OK".

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgnBlqNyAZUDtncIkeOCqfGDqkL0mnXDdtgi9NWV9GiRSqlR-DgZFhL2CsoY6Sr-_Q1Otx0JFm8xSusSd_ev181xS7vi7IA58QtWMzab_aKJVLtLsTxvOonU8QR4e839TMQYXV9l1vEdQqp_b78OEmKLSqk83wCXtEkOdqjdIbOU4BqDQnBc9sRD97Dvbf_/w641-h455/V_BOX_002.png)

Agora vamos iniciar a VM e instalar o GuestAdditions no SO para podermos configurar a pasta compartilhada.

Abre o terminal e vire root. Digite o comando "df -h" para listar os File Systems montados. Podemos ver que temos um "VBOX_GAs_7.0.12" montado. Devemos acessar esse File System e executar o arquivo "autorun.sh" conforme abaixo.

OBS: pode acontecer de a versão do Guest instalada na sua máquina ser diferente da minha, dessa forma identifique na sua VM o nome correto do GuestAdditions instalado.

use o comando "cd <caminho do file system>" para acessar o diretório.

use o comando "ls" para listar os arquivos dentro do file system que você entrou

use o comando ./<arquivo sh> para executar um arquivo do tipo shell script no linux

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjzLJH91Ql5GMPDXWa43HDDxve5r1WPXRBtTr6MFPugEfHODvOOsXX7CJvsCgeZkSku8PrbAci43vDEo_ljdfNWh6k8ynHOaVK88ITT0QWn5Fbyvs2rOnt36bVbLiFs0d2R02-mBsJp5-OgWeamMyc9q85lPgPuXwYUAeH9UIlgMG_viXWql67ZMtCyG75Y/w639-h515/V_BOX_01.png)

Após executar o comando o GuestAdditions será instalado e ao final será solicitado para que aperte "ENTER" para finalizar. Depois que finalizar desligue a VM para que assim que ligarmos novamente tudo seja instalado e atualizado.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgc3oLYk7ClD59Gbp68DaYMPru0jjVdQQpXiPgpqcp7flqkl7nSsvEgsS5Xme12bZPkNUt-eEYUiKfAMGHYopWmtuxmUYUMT335KENgx5MYs-AZScIshoiUZABdk2zUnPK4qhu0X6PJFc4FRvY711wed3vN4EiLKMg57NOgsY5iv7YyTb2jzIL0vH_7p5wn/w639-h513/V_BOX_02.png)

Agora com a VM desligada vá em "Configurações" e depois em "Pasta Compartilhada" e no canto esquerdo clique no símbolo da pasta com o ícone +.

No campo "Caminho da pasta" você deve procurar uma pasta existente no seu computador para que você use de ponte para transferir arquivos da sua máquina para dentro da VM, eu selecionei a minha pasta Downloads, mas você pode criar uma nova pasta nos Documentos destinada para isso.

O campo "Nome da pasta" será preenchido sozinho, então não é necessário alterar.

O campo "Ponto de Montagem" vai ser o caminho dentro do Linux, assim como criamos os pontos de montagem /u01 e /u02 na instalação (PARTE 1). Aqui vou criar o ponto de montagem /downloads.

Selecione a opção "Montar automaticamente" e clique em "OK"

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhSL6MhRX62HaDJApFG4VQGN8mlhH4oRuJbmi3d-BUCRAfX_b0A4eImf3N2HfgOZQojmZW1nat9rpprBi9vOqEY0iUnFWBlGLskFec50zeIeIiyOAPe9Srwpt8FUz915K15e0V0Ar2l9b75jeBX3-f4yoX-yPajd0kbMe8wRPB9-1QCp-yKsyARwSoMCbMG/w638-h451/PASTA_COMPARTILHADA_01.png)

Agora vamos ligar a VM e confirmar que o ponto de montagem /downloads está criado.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhGcNjtyOAb4Tser01URDUrEkN85g-bovEZzHayiYZyFbN0SZsW15nEma5Gg7hVeypMmuLdwX-Kjosu48BCvEnN_K4e_02xV_giOqt6OK35la_2wr2Tedr_nB9TY5Y7GzfQQQLEeu-ylUL-N19U2HB1Syf31AvKN1dPrCGRKT5y2ftPew9-mPg_Gl-RYPfW/w639-h411/PASTA_COMPARTILHADA_02.png)

Feito isso, temos agora uma pasta compartilhada para transferir os binários do oracle para dentro da VM. Agora vamos realizar algumas configurações no Linux antes de executar o preinstall.

Host Files

No arquivo hosts que se encontra no "/etc/hosts" vamos adicionar uma nova entrada com as informações de hostname e ip da nossa VM.

Com o user root:

use o comando " vi /etc/hosts" para abrir o arquivo no editor de texto VIM.

use o comando "Esc + i" para habilitar a edição;

Navegue com as setas e "Enter" para pular linha até o final do arquivo para adicionar as informações:

```
192.168.56.6  orl8db19.localdomain  orl8db19
```

Adicionada a entrada e use o comando "Esc" e depois digite ":wq!" e "Enter" para salvar as alterações e sair do VIM.

Para validar se o arquivo foi salvo com as alterações feitas acima, use o comando "cat /etc/hosts".

Caso digite algo errado no arquivo e queira sair sem salvar aperte "Esc" e depois digite ":q!" e Enter para sair sem salvar.

O arquivo deve ficar assim :

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgLs7KyHJwijongJ6oXjQ7YqyuwEftMWgX7QTdKTTLp9evjqTwbnw0NoWzYOtSpCk4NCKogB1Eg7fEYDAl7F1YqqmVQ0D2b-nbhUXoZZa7uun1xmvKURl3O_R-lQbKFfkR3b67h88atGx-YIhrWtwKSGt0N4yxQCgfKFCMmTUIiZW8d2tu15r6Bc_mq1fEA/w644-h396/HOST_FILE.png)

Host Name

Agora vamos editar o arquivo hostname que se encontra no "/etc/hostname" usando os mesmos comandos acima.

vamos adicionar ".localdomain" ao final do nosso host caso não esteja com.

No meu caso o arquivo está correto. Use o comando "cat /etc/hostname" para validar se precisa ser adicionado o ".localdomain" ao final do nome.

Use os comandos do VIM descritos acima para editar o arquivo caso necessário.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhKPuETDk0_Ji3fwbaML0l-A2f7AY8YkEzAXgJJmE98kTpUHI4XDhB6DIItLgIwghZRf9eFfGlAJdPK8gn3u3SLItyzpRIJvSrla9J-CP8O2ke6Chdwgk57X3XAD2VXg1OctA1Wp8cbBpoerWExYvJVfj_Yk_FGbiontxNk8Cu0qy6R7Mx0pB4_oUz35pyU/w639-h437/HOST_NAME_01.png)

Agora vamos baixar o Pré Install que fará todos os ajustes necessários para receber a instalação dos binários do Oracle 19c.

Certifique-se que interface de rede 1 está com as configurações de IPV4 automáticas conforme abaixo,

caso não estejam, configure igual às imagens abaixo e reinicie a VM.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgNarvkccF3cY6pygCKRSz0ZWtA_mHWb3TI_BiqvRUZODDn4BxsuqodSwlTKuKJ3Qe837b3jEEb7yFSrni6nl6vGPCcYJtT2-1KFpQRJXMXNRSYgwNlN-PwzMWqJweFuKyTjMcKVLizIx1rgJ3YCA1gTxSGroz4T1jTZ7eGuJih3W1WK51OGiz5GbjqKBZH/w632-h446/REDE_01.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi4MULjybPaLEPqL4D7woYKNcKecyUw_B2n-DxjaETLTY0WtOlG9QeZNUtmzD9qO7zLWwpFYLaw0KA5RPEI2cKMpyh-Zl_A4KEnDeK-pWYZx9MfXC2DksMU8Ih0jCqCYvbg93PC-kwJCn3UyLak3nN2Jwxr5WfCUNOOY4UMk9BIruGJO49zL-WzuuoqqZBk/w635-h448/REDE_02.png)

Após configurado, execute o comando abaixo para instalar o Pré Install de maneira automática.

Use o comando "dnf install -y oracle-database-preinstall-19c"

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiayeqHRDROXifwlX9IloU13HZgK__-0NkN7IAxUYe5r7qn0piJrIV_p5d3wlO2aUhqzPX69Auwm8W2Z-ZRT3RnPgT3Xlbjf9WAhWj1H2uG6vqvctHhD0qQKF4RSKky-54pAWITnM6Tw1zSKnc8CZ-wZAewi2GklmFP5jKL9MHCo2MsUS0N4-LNWcK6Yt6n/w638-h405/PRE_INSTALL_01.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiBBww2JSFmajtavvh0JFLCAruoQGDWBlU8MwSKOMOdR19p_JrFUa5VuvsIz968DC_NUAdmaeNx9yklf8uYte4fM4rtlEDAA9QTwvtKO-IfpcFBJ9INvhNcLan9jTzOyJ1XfvAHazDYzqYbZotzTVCVw3VG2hm3IcF7mq9FeqVlPWwb1p1cOrZ0R_oKTFzq/w636-h352/PRE_INSTALL_02.png)

Instalar também as libs abaixo:

```
# New for OL8
dnf install -y libnsl
dnf install -y libnsl.i686
dnf install -y libnsl2
dnf install -y libnsl2.i686
```

*Caso queira realizar a configuração de forma manual, abaixo o link com os passos do Setup Manual :[https://oracle-base.com/articles/19c/oracle-db-19c-installation-on-oracle-linux-8](https://oracle-base.com/articles/19c/oracle-db-19c-installation-on-oracle-linux-8)*

Agora após executar o pré install podemos ver no arquivo de senhas que o user "Oracle" foi criado:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEijsPsNN7j13Ai7i4DDfei_hdFFZfSRlBW3NtfQJZJGAJT6YzWroYJ7G9CML0v0ZhdeBpygFMZxBKHw5locRfST-AM7EWmCLFSj_xZePwKJ5SHK35wEtn8scXAxA24IuKW4c8lI06Uc441e00jFD-B3aZ3ooiNN8HS8p4IiSIby21Q0ik-gdkKhFaJnMJRs/w645-h125/USER_ORACLE_01.png)

Agora vamos trocar a senha do user oracle usando o comando abaixo:

use o comando "passwd <usuario>" para trocar a senha de um usuário (É necessário privilégio de super admin).

Após trocar a senha, salve ela pois ela será usada mais a frente. A senha que usei foi "orcldatabase", mas você pode escolher qualquer uma de sua escolha seguindo a política de senhas.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhVn6WOlXuep5CoH0jjGqo0AAWPihTEIYvHW-POrm3llfW3H035rMDdZJsdC3Omm7JSQYjqMdQ-1wTznjpMiWnrQMvDmW-Uc8haguqhCT1WuuMD9bnpZr4ktqUe6dyyenaq5qk8HLmkkZ1gK-Kl3ugNJLmkrJ9GFo6B3_XaCq1O1DoifSzCkPST63KaVqiA/w650-h128/USER_ORACLE_02.png)

Agora devemos criar os seguintes diretórios os quais abrigarão a instalação do Oracle e os dbfiles do banco de dados.

```
mkdir -p /u01/app/oracle/product/19.0.0/dbhome_1
mkdir -p /u02/oradata
chown -R oracle:oinstall /u01 /u02
chmod -R 775 /u01 /u02
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi4ozsHM7gmYkHLu9i_Cvnrw1__E0UivQSbSqMLVXgvZFSIwkhp1_UDzti1qki9U_ZJZDxEChA-KU0TveM8f-a19kzKDJTQpzP2RpQU7sE5BATS7tMf78SLMF_r0o6Ah7p71ZHNVvEKtfrlmuaycTAfiTIofU1_-hhk8aGxn-S4CUo-ZBwFHVcQjDdoHlG9/w659-h109/CREATE_DIRS_01.png)

Agora no /home/oracle vamos criar uma pasta onde vamos criar o nosso arquivo de variáveis de ambiente que depois será apontado no .bash_profile. Vamos logar na vm com o user oracle e usar a senha configurada nos passos anteriores e executar o comando abaixo.

```
mkdir /home/oracle/scripts
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiqABF9BYCDhDX4DjGwb84F5UMMZUfwyTukeGKOa-y2w5PPFGpZtedpHXwCKALXjUxgiO3x3iUpDJQ9zosfqcb24e074pQ-dRzsSONxCh94unayIV7KVBwmOaAVFqMJ6SsUcY1I2kCOadqtWtASf5skcAWqsp3Xlxiewyb2Cyoem5nKhOvNTEvLT3bf4j1W/w658-h189/CREATE_PASTA_SCRIPTS_01.png)

Agora vamos criar um arquivo setEnv.sh e configurar as variáveis de ambiente dentro dele para poder iniciar a instalação.

```
cat > /home/oracle/scripts/setEnv.sh <<EOF
# Oracle Settings
export TMP=/tmp
export TMPDIR=\$TMP

export ORACLE_HOSTNAME=orl8db19.localdomain
export ORACLE_UNQNAME=orcl
export ORACLE_BASE=/u01/app/oracle
export ORACLE_HOME=\$ORACLE_BASE/product/19.0.0/dbhome_1
export ORA_INVENTORY=/u01/app/oraInventory
export ORACLE_SID=orcl
export PDB_NAME=orcl_pdb1
export DATA_DIR=/u02/oradata

export PATH=/usr/sbin:/usr/local/bin:\$PATH
export PATH=\$ORACLE_HOME/bin:\$PATH

export LD_LIBRARY_PATH=\$ORACLE_HOME/lib:/lib:/usr/lib
export CLASSPATH=\$ORACLE_HOME/jlib:\$ORACLE_HOME/rdbms/jlib
EOF
```

Uma breve descrição das variáveis mais importantes: ORACLE_HOSTNAME se refere ao hostname da vm que alteramos nos passos anteriores.

ORACLE_UNQNAME se refere ao nome único do nosso banco de dados

ORACLE_SID se refere a nossa instância de banco de dados (bem comum ser igual ao UNQNAME)

PDB_NAME se refere ao nosso Pluggable Database dentro da nossa Instância de banco de dados

ORACLE_HOME se refere a onde será feita a instalação dos binários e executáveis do banco de dados

DATA_DIR se refere ao diretório que abrigará os datafiles, control files, redos e etc do nosso banco de dados.

ORACLE_BASE se refere ao nosso diretório base.

ORA_INVENTORY se refere ao nosso inventário, se já houvesse uma instalação do oracle nessa vm, ao iniciar uma nova instalação o instalador detectaria a existência de um OraInventory através do arquivo /etc/oraInst.loc. Assim ele usaria o OraInventory que já existe e não criará um novo.

As demais: LD_LIBRARY_PATH, PATH e CLASSPATH são variáveis destinadas a binários, libs, java e etc. São variáveis importantes relacionadas a apontamento de versões de binários do oracle, libs e etc.

Testando se o script está funcionando :

Execute:

. /home/oracle/scripts/setEnv.sh

Valide:

echo $ORACLE_HOME

echo $ORACLE_BASE

echo $ORACLE_HOSTNAME

echo $ORACLE_SID

echo $ORACLE_UNQNAME

echo $DATA_DIR

echo $ORA_INVENTORY

echo $PDB_NAME

echo $PATH

echo $CLASSPATH

echo $LD_LIBRARY_PATH

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgjfUtj1GvrFiag4vVkmV5ZOb0UK-Sk_6hHMak9F5yAzY4a1cUy0vHdpX2s5JgF9RXCGEf0hyphenhyphenwtpv5xcRpaR1ry2F7YEy6hevckjp6jwTmqeQEYW1o4DaU07sypyhaoOosnGtijqotW3w7TQFjNU0cKDuwvlMdD7AMnDprT_DJ8ne1sxT1t9U548XfBS6WG/w657-h456/VARIAVEIS_01.png)

Execute o comando abaixo com Oracle, o comando adiciona uma linha ao .bash_profile referenciando o script criado. Assim toda vez que logar com o oracle na VM essas variáveis serão configuradas automaticamente.

```
echo ". /home/oracle/scripts/setEnv.sh" >> /home/oracle/.bash_profile
```

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh4a_OtfZTyLa-HEhOWPbUVAbOXSKsKcFoIgN4esuodj1EFuBhI11P7MJMU_wrWsMx0znLXQkYLNLJsnMeBAX2frRKXfD7O1QyzrXjjdPb8JOJx1AW_BkrZKU5eq4ImTx314O5E_bbmAMUlAiYpxG9XwzGS57Mn8bO95mcOthrVBF7rWbySF0AJ4hrHkAfL/w653-h339/VARIAVEIS_02.png)

agora, no próximo login ou executando o comando "source .bash_profile" dentro do /home/oracle

as variáveis serão setadas de acordo com o que configuramos no setEnv.sh.

Essas variáveis serão usadas na instalação do Software Oracle e da instância de bancos de dados no modo Silent/Interativo, é de extrema importância que as mesmas estejam configuradas corretamente.

Agora vamos criar dois scripts, um de stop e outro de start.

```
cat > /home/oracle/scripts/start_all.sh <<EOF
#!/bin/bash
. /home/oracle/scripts/setEnv.sh

export ORAENV_ASK=NO
. oraenv
export ORAENV_ASK=YES

dbstart \$ORACLE_HOME
EOF


cat > /home/oracle/scripts/stop_all.sh <<EOF
#!/bin/bash
. /home/oracle/scripts/setEnv.sh

export ORAENV_ASK=NO
. oraenv
export ORAENV_ASK=YES

dbshut \$ORACLE_HOME
EOF

chown -R oracle:oinstall /home/oracle/scripts
chmod u+x /home/oracle/scripts/*.sh
```

Quando a instalação estiver concluída será possível baixar e subir o banco usando os scripts criados acima com os comandos abaixo.

```
~/scripts/start_all.sh
~/scripts/stop_all.sh
```

Instalação

Dando permissão para o user oracle acessar a pasta compartilhada, execute o seguinte comando:

com root: usermod -a -G vboxsf oracle

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhp70gf1h8v9rKVYbwyvFPvbGYThjpBMxM1V0a9hzvzCnx6FXGyTuTYAiNIe88Z2Hl8yULYEIP8EjlNteVnA6-SDsLiy7wP8zKfQZ0wjOi1SkvAiCd7d8KwE7X7nGDsYBxqaDhfQRFppr9MEgwI1UB1ID3QPsTXAGUM0whOW85MXg8zlgXSoDPd_Zxw2NO_/w660-h157/VBOXSF_01.png)

Acesse o /downloads e encontre o arquivo do oracle baixado

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjqd2ZEukVBjDSuQywJtsXMzafxI1MFIP4ARfHVhcwJv8TSaZjXzetmE_GzKRz9XPhEQMGEMrneB6bSJn3B_mjwI4-tPgGhpQQIVTllISh_Ow7PD3vdmnwXeg6ntR60ouLo9LETPuicoox1O2L6ZkMr0-TrX_A3WBNNOg5kSL5oDTCvBBZLyecrfReW7qSy/w659-h87/ARQUIVO_01.png)

Acesse o $ORACLE_HOME e descompacte o arquivo lá dentro, o comando pode demorar um pouco e isso vai travar o Prompt, aguarde a finalização até que o prompt seja liberado.

cd $ORACLE_HOME

unzip -oq /downloads/LINUX.X64_193000_db_home.zip

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgBamVa3J7kwXepKIfQS7MhEj8pH8kdj4VWny1Kj-mTFFqR5oKN4HVwnUWECxeQq4Lba-87z3ZkXeeRZadsq9tqmux6f3Dj7EA5Pk0uKBxPFkf3dn_uXZ9CIOblQAOrLQqeptrjy2lONO8YGxKigTn6jWgPRhLI4ut2kkoIVaa_JZ8BkNL0eSIHPJAGq3xL/w653-h59/UNZIP_01.png)

Após isso, se acessarmos o $ORACLE_HOME podemos ver que foi criada a pasta dbhome_1 e os arquivos foram criados dentro.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgJ5pekNOKmSqKg4Bh2Qz-ShWrJ2pNFthsldBZK9wqiXl0hzLzBLlnhVVgo_oxUL8Aj34IyzawBety26tGah5E3ThqNd-1HoMSk-o0UAZWYOtWKxS_J5Fnqb2KUV8koUsTuiLCd69NQDH0FfFnxijFwn-SRNBhWdXxBu4mFS6UB7lhHM28sR5CT5n-lHep0/w653-h133/UNZIP_02.png)

Agora vamos executar a instalação do Software Oracle, podemos usar o modo silent ou o interativo.

Abaixo as duas alternativas. Para o modo interativo se estiver usando o MOBAxtern o mesmo já exporta o display sem muito trabalho. Dessa forma para não alongar o post vou acessar o terminal de dentro da VM, acessar o $ORACLE_HOME e instalar pela interface gráfica.

```
# Fake Oracle Linux 7.
export CV_ASSUME_DISTID=OEL7.6
```

```
# Silent mode.
./runInstaller -ignorePrereq -waitforcompletion -silent                                         \
    -responseFile ${ORACLE_HOME}/install/response/db_install.rsp                 \
    oracle.install.option=INSTALL_DB_SWONLY                                                \
    ORACLE_HOSTNAME=${ORACLE_HOSTNAME}                                    \
    UNIX_GROUP_NAME=oinstall                                                                       \
    INVENTORY_LOCATION=${ORA_INVENTORY}                                      \
    SELECTED_LANGUAGES=en,en_GB                                                            \
    ORACLE_HOME=${ORACLE_HOME}                                                         \
    ORACLE_BASE=${ORACLE_BASE}                                                            \
    oracle.install.db.InstallEdition=EE                                                                     \
    oracle.install.db.OSDBA_GROUP=dba                                                             \
    oracle.install.db.OSBACKUPDBA_GROUP=dba                                             \
    oracle.install.db.OSDGDBA_GROUP=dba                                                        \
    oracle.install.db.OSKMDBA_GROUP=dba                                                       \
    oracle.install.db.OSRACDBA_GROUP=dba                                                     \
    SECURITY_UPDATES_VIA_MYORACLESUPPORT=false                          \
    DECLINE_SECURITY_UPDATES=true
```

```
# Interactive mode.
./runInstaller
```

Não esqueça de executar o export da variável C_ASSUME_DISTID, caso contrário o instalador apresentará erro já na abertura.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhGLcHMrSxDDx-ISuHwL64KOpdDM1ovl6yWbUdT8xp8-oRbVy7TMn7MKNu0_Cx4rV_-KxKd6xuKCREFQ_wQ9xk4sLQoIuVPkOUuH89Inp1vMkLgW2atbOvTa24Ig_RxvWP74LjMf1UJxHr9o5chuJtD69s9EBdeYlU_VPsTO2bFq9ldSJVii_Vb6lS2K_Fv/w678-h513/INSTALL_01.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgecIsBM-lIJzJFl6t3Hh4-14pjcoBU8zjCCbbB6McYstsDd0I470YbrVejiQgaP3LcrqGmaHzjZ0i7UxvPBIOmwP1G4bcSl1_gB4g8U8cUrlXkeBFxBgnWkUf99e6thd47lDSbQEVZ31_U-Cje7ALcj1GndZOcKyCEM4xRXRGkPnFABqarQgAGG9Nq7wtt/w676-h509/INSTALL_02.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjvk02xkbwsftQp083cdVJKISLJTCuKYDBGmTmSNaM416sej_YKbhUOqqTjC1ximpizWL73OcJB1e0X61uz5Nyp3g7gE7UxeEEh0eaePyOz5e5kQa4GMX_18vMHx5zTHDUBIRI8U1GJdiiqAai13wtJmEZfGGgAbtyMlYrlBfFkoBE0kygQuZjvAyZHsNrY/w674-h508/INSTALL_03.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhyKDY-Hm7tusPhdIxTadHoTRv50vEBz2e25Ibx_KPLBbPxZqOK4gD23SYerK32Smw3ErjgJPD30Y8S9DaBIUCk5Uoq49PWk8-_SIFHcbcrzwcuRJQc7ATV_6BU6thNAcnBhTDozeBkQWMc8QQpsCCsmscZ-y3pHp03XTDe3GJybCekZHPa-Cc2K0zXNq8X/w676-h511/INSTALL_04.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgUhPxG34XftaI7u1i-9REsKrP4dasFCUO3tghyphenhyphenri6yEv-KRZJQVQbF2_R4WbezIMpui8agj-KpPcHSMh8iOwWomubtZ2D3UkwK3H9ajSAtFQ6yeLGHnvjwu7cDfSOqPHogtbOHAHyYiJ8jD7AtlLgBXybWQQ0YcoIXQswuwuI0GNo3T4XUUCtG5DciAmHS/w675-h508/INSTALL_05.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhBedQD7zta5sNkZ1uKe33Wyee4-f8riT1bOoNDBJnSvqEGPdJxWr-9Ojo3lXh3Gy_MRO3BAXGBasuEPjfLv2oxJXvsWKyYRi-X9esWWYVhqE1B3ckdPNhNX02Bz8lOHh9FrJooKzvNd-GGB7rUEgkuFkK9IZ7ygj8ALrw1J8_bZS0mxOjuTKvGirzOJUKi/w672-h506/INSTALL_06.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjqtZ1kihxQZETDAHZ7a7xeO6psSyl2xTyMJWh9-GVhn9E2350O-1iXDPeF2J5zvWffaGOp3EY39_78noQXf5x0ygxTRFpr4M2-9lLNMvmdYbOY737IicfW1D2HfLwdqltiMpBrh3QPZc3NrNMvuldp0PXir8Vsj0AiXPJXV7xP3TXkY6pqacX_xDRojd0_/w673-h509/INSTALL_07.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi0U0Bo1sdTLImpO2641_XU-nxsvscPqsqfnBX1_DzUg7RaxIijQAKhyaUVUk7TvvBVEHXmPK87OVSkOzxIZeBZ8uLw0dJ-YnsT_IgWJbMdYonPP7Kw8mIr1pdQzulmrP-1TSto2xiP_67dDQ7hsLiTELRmgOTyc5dMIlJtWq93f_QbMpnf5wFwASa1C9Q9/w671-h507/INSTALL_08.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjV8BKxX27qaV45DkQJM8nFR2FgwQ45hKcGZsp9hmHiEOi8NUnJZ-h_goKdy0iF9y4e3Ik95SBU0do3y8eT1lPllAX4Ru48jR-Asb4-TKLUiRSGw_fg54vCE0NBBVUfozhWIfaZnx4tG3o7zHkTFvssRSKUVlBXaBI6QdLzi06u-JFlLGSs2mymJPzoSKzY/w668-h503/INSTALL_09.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgRxYD1quB2myI4Tfp672k8sXb_vTqni0I1K-Fye-OJUYLnUw1EcbUrPaia254BLJJYUZQeUYSIijiIPDA7V90HIQX7OZWsRzwSSC0g4ZuoCmRj57C7lVZNepXyILTrKF0GLXv61miolHCLL30nibxcObsILAV5WE6Ea3dDOCX0DX3-jRejxNDLaDEoKA-M/w667-h504/INSTALL_10.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhuPK3knZGKR25s7cHDtAZcHkWzq8ciITERvJVKOY0oY4sMXtRc4T1tfbm-zvpRvxTlg6GqFzyPEXpkk0QTcfKzmV5inLQKGWC-XW_JYntvqllfVFhiNEvWn8Q3uaVLqcb5-58BvZQjdWic1z_nRO7mi0CwaB_WU8h7yHpBGp-iHab4F8kH0dPTPw8_O0fN/w666-h504/INSTALL_11.png)

No passo 11 conforme imagem abaixo não vou habilitar o recovery, isso será feito ao final onde vou mostrar como criar um novo disco no VirtualBox e configurar o mesmo para o Recovery do banco, assim segregamos os binários, Arquivos do Banco (DbFiles) e backup&Recovery.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhXeusUna7Hgok6kTfs0c982PVDg1r6wsHdz_RxPxq0GfUEO0figBapCThD098tpF69Tai32VGWmk_Rjqo-9dmqzEAIlR4rri-oOexD6rxX0UG1sj698pWCc6GLXGsOPpGLXMjJdWiXJo0sdVZA-MklHVEeX1bi-OwDaXPCeXDZlUrTsrzb6OjbNtCO7UF0/w666-h503/INSTALL_12.png)

Aqui podemos usar diferentes senhas para o SYS, SYSTEM e PDBADMIN, em ambientes Produtivos isso é de extrema importância. Nesse ambiente como se trata de um laboratório vou configurar a senha "oracle" para todos os users. É necessário clicar 2x em next para confirmar o uso da senha fora dos padrões de segurança.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiaCgK6C3Lb4JwUWnRVwqwZ-12hqyinR_wV4Dd05hGaNIjtwGQpIzZcnSHyY6AX8OCCWDWSudmV4jqj61sovS2Vy-SSXtMnUnKAxSoPh_tb4AdYSed2VJr2h8s_DWjwRXRFd-MsQAcAkEHtyXqRxKcpqpNaN9TIOHn2q4P7R_GHEei35GZj6jkdMQQvaHHx/w663-h501/INSTALL_13.png)

Configure os grupos conforme imagem abaixo:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjigPsGTAyv_BhM5gwnIaR9-7pmX0aWgv-opGvdulbnNRMfRv_xtz3-X6PczqXnE1U5mSgtBAkJREF5UqMXfuZPYg-RJYNO0Z7COj50k-3Ms1WkP1TmEp6G4o12ivFqTVPT6pybuHCnh-p-uwHFaRC7W8IrqR-AY_5PwvtBwb-nj4zHiAXJ1kRQsG-IVWcb/w662-h501/INSTALL_14.png)

Ao final da instalação será necessário executar dois scripts como root, são scripts que alteram o oratab e configuram permissionamentos dos binários do Oracle, na tela abaixo podemos informar a senha do root e ao final da instalação os scripts serão executados automaticamente. Nós iremos executar esses scripts de forma manual. Deixe a opção desmarcada e clique em Next.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjQEJIfJNQOQSstlMCgPQNj3zhT90HEfRABD9AtA7FaPF-82cvQW4lZRK9uED8pPCX_TfP-2i-aGxLUH8OHq1K45EoHeeady2ALQKT_FhyphenhyphenN1Scdr0XmnrdZbjzbc6td10oBGiYhZS0eVXzznR4z_lta_teMaNsup0s0xt8kgKvHeGKvuKSLLAr-atMGqf8u/w662-h502/INSTALL_15.png)

Agora no Pré Check de instalação foi informado que o tamanho da memória Swap não atinge o mínimo suficiente para a instalação, podemos ignorar esse aviso marcando a caixa de seleção "Ignore All". Caso outros erros apareçam, peço que revise os passos anteriores, corrija caso tenha feito algo errado e inicie novamente o instalador do Oracle.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjT_KULIj15h-n7FMYgkBCRyT8akPdILWqxv_zGSQi1JVkqlXGhUzL5sHJuJhrZNmcXacgh32Pyc3H5APdRj01Cla6Yk5DbSbNNgOj_Y7EoZoAcbWhxCQjCn0ggNFnJxBBABrcl6AXoPNAXZRb2OsWVa-xMkD0aMDcvkwq7Q9CAzVpa_PNO6CQLmSxXQXJL/w661-h498/INSTALL_16.png)

Aqui será mostrado um sumário de instalação com todas as configurações feitas, aqui temos a opção de salvar esse arquivo Response File que pode ser usado posteriormente em novas instalações em modo silent. Clique em "Install".

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEip3rhfOPjw5-ecWn5ERrxyl5E8w_fxjAmqNBZlNwtT3ooZ3wPfWC2shcUraWWJoYsmLPZ_tlQsnYdq4u30b7LmcmYCMcLDKiC-f-97OcDvDIUeRyjQc-cNkkL_5lXZlyVk5XL2OoQiNIcLPSeBeJyINpbgSbDFp9LqSOJBCz8_1bA6XUEevwI_jE1pxWVl/w660-h501/INSTALL_17.png)

Na tela abaixo teremos uma barra de progresso da instalação do Software Oracle e criação do Banco de dados. Caso apresente algum erro, a instalação será pausada, caso isso aconteça, abra uma nova janela do terminal do servidor, realize as devidas alterações e continue a instalação. A instalação pode demorar um pouco e em certo momento será exibida a janela "Execute Configuration Scripts", nesse ponto será necessário abrir uma nova janela do terminal, logar como root e executar os scripts abaixo, após executar os scripts, clique em "OK" e a instalação continuará.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgX16LYdzJlRLkx24dXNVdPPI5VzOeTzkTWaT2LzGNaB7Yvz5kVGjm6WZkY9T8wKTcQCgIkNbgQr2ZuLhrwFqgcoOx_lBy-os_zanVPXLIMzLAJZbkF0KyPJn1g7F2Xp3H3AN1bxp_AJMI6GwDwfBcLtywbof4NEBUyzmdhdjjSvV50bQQppGjvVkUOAYgX/w659-h498/INSTALL_18.png)

Primeiro script:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgVTsh-aHFmQiM_7cPclhURRk0IBRoLQTzzMIS11pcrKSgP3nY_rt7oexIcFYCOzcGi-QaJzg-fz_78TrFJqpJCK89Qm_BhB-OVeI51kMDCePVLKU8IuKPi3OGkN2xqwcJHW87cAt3zvqoEYCINOJwW7NsKkEXjNirvMKLuCzNyOpDbxinKLGEyoEZy3FU3/w658-h380/INSTALL_19.png)

Segundo Script:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh0Bwlv6actlh19Rdf1az0rcFcy2f8hX2uh1ku-XTQiSAKZjU54uAKXg0Z2cqZWZwQsOr0SscPNPXZ3wnwgFg5T32K8BB3v_XIlHn1-GlkBPg4qL_0XwzIGnLQCbHUP1oH4p4NNzefshtXLK9hGurMr9F7gno794fMOH5OhVj7NNUMHeCkSGE7H3_PRLLO3/w660-h404/INSTALL_20.png)

Após executar os scripts acima e clicar em "ok" para prosseguir com a instalação a mesma continuará e ao final apresentará a tela abaixo indicando o sucesso da instalação. Clique em "close" para fechar o assistente de instalação.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhZuQuIM4oCogarcr4Ck89eT7Plvzstq9KCDr0vYLOU6Fbx0d4ORYNVv9Ei1OiRm89fjg4Gwzz-uR6jOcZmXzjVX8S7Xiks9J54xNtTow_IiBZdglQsAryW_zUfXHNFSkradZ3OBvAEsn1zO8OqEPEkXgh8mgTWCAfFbrw17zVEVatSP3dZIyTLV-CrKiYc/w663-h504/INSTALL_21.png)

Agora no terminal do linux com o user Oracle vamos checar se o banco está ativo e se o listener foi configurado.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjHQLqEnKawkib6oZtPvjZ8G537vas9kJNmDhBcIBjzT5M4-4wxa7a6iu6Rez8e7U7T17bM1dyRAnQcZhs-nRX-Ps9H4rvza3MvYJsmPyRaJ4-9FmuehOHM50G2WiNzZ9BitsSiIZsm9rI8uiLPzQo_XpgmAN0krytmDdMM5Qd7AsEGfidFRdyIBr5g2Jar/w659-h418/INSTALL_22.png)

Agora vamos acessar o ambiente e validar o Container e nosso PDB com os comandos da imagem abaixo:

Comando 1: Comando usado para acessar a Instância com o user SYS;

Comando 2: Comando usado para validar onde estou conectado atualmente: CDB ou PDB.

Comando 3: Comando usado para listar os PDBs dentro do CDB.

Comando 4: Comando usado para listar o status atual dos PDBs.

Comando 5: Comando usado para acessar um PDB.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj-Ab18BgMq0DkqT6zuAO97hsnR2lTAuI9KNf0MdJcF_vg8fFijqKnp6m21VT8yuCiTTq4eD3yw7dLRLuH1F4lN5ukL4CQaMz-TosOpI2pImd6Y2TvwrfdAbzsgXZFlFDLyQhApjq8Vj5OwAY2wMtIDSwt169qvdGQSCDaCFwNIMAY7YdyxCiHqNiPdP3I9/w665-h484/SQLPLUS_01.png)

Explicando de maneira clara e objetiva. O nosso CDB (Container DataBase) é a nossa instância, dentro dela temos os nossos PDBs (Pluggable DataBases) que podem ser apenas 1 ou N PDBs. Para mudar de um para outro PDB podemos usar o Comando 3 para listar quais PDBs temos disponíveis e o Comando 5 para acessar esse PDB.

Feito as validações acima, agora vamos configurar uma área de recovery para o ambiente, e para isso precisamos criar um novo disco no VirtualBox, montar esse novo disco no linux e fazer as devidas configurações de permissão para que o user oracle tenha controle de leitura/escrita:

Primeiramente vamos desligar a VM para termos total controle de modificação no ambiente, feito isso vamos em Configurações, depois em Armazenamento e na Controladora SATA vamos clicar no símbolo quadrado que indica "Adicionar disco Rígido":

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg2XVlpsIwHQbeiN8rdoYfxMhSkUMpD_wjd5d_kDn0_Bd4A0kG7Iz7oHLo-F9L7kZyRJYUSYhR9zczud0jseM6HTYDYkzlFXBXsEaXSodaObTuAK5DffWWGdIrcQ5f2A01lVwXFF_B6KQQRBse7hRheyxOCarkAUlO6_Z1FPmW5yRf8PGZ5a8y5cUP3iwIG/w667-h437/ADD_DISK_00.png)

Agora na próxima tela vamos na opção Criar:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhU3rvtUNc9P56Ro3HCK1sYu6sKjUuzLFtzOa3TT5VJMRC9s_od6QeYW-AiuQRZLUmwa11dcdyOy9e49pcr_rl2Ue_63Nwr6WczV2oWJaULzgSjEeIIi-SRbZwFm7OUfCva1GZoUl6BWolyCDvHpdikIc2Et9B2WiWfppBdXczDSFwvSLoXfeFwdV8Zet6S/w667-h496/ADD_DISK_01.png)

Vamos selecionar a opção VDI - VirtualBox Disk Image:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiHg8pKr8OUv8lFyDew-OFSAJT9zCo2UHWZYthxY0kvNm2xa_gHnHL5hew4kiN00IsjeZFyyv1wufOd0qy1sfRdsHcEI0AE16_AJiyWM8dxChdFidzUyCOLyl10Kf6epUhkxhLFt0y_MiuIMhLN4qQM_XqhNl4mk4BHBjVlWPN6cr_3CaQ5Trt81OMj5cLv/w666-h521/ADD_DISK_02.png)

Aqui vamos selecionar o nome do disco, no caso eu apenas adicionei um "_1" no nome já existente para distinguir e quantos GB queremos que esse novo disco tenha, neste caso aloque no mínimo 25GB, eu segui alocando 30GB. Após isso clique em finalizar.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhmh1t0CQvNffXw-m8Nx4IBHrCL_g1rBtsubK0jmZvBua5C9cCcvvPtRyZUuP734dWMd0VzR-2uJ9KcVaKCVkzAwwFkvvfbvNCFA3e5hasX5zMrDvYOSULOmTRLNMMbM1obNB3XMueQfFubRhs2GuHvychvurqAFavagoK0KWvPiqTj8NIo_wbxyRdEpI6Z/w665-h372/ADD_DISK_03.png)

Agora com o disco criado na lista de Not Attached ou Não Conectado, selecione ele e clique em Escolher:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj_-hHgiYUf_y6wFQQcyMExCcxL4q6pCEZKT16AC0HB0rV0uNHGPpEKAqJb3PgjcSVXGh2cWdwy1w-VWD_1myWJNyUhfhYWS0m_8NX7VPUhHsSRNTPhsRccklvGvET_gIALuhPfxb8VkaliKI82HOMxRpAYeYWx2FpO3qUir4jp25PjHG2Ro7WS-t-VrTRW/w666-h514/ADD_DISK_04.png)

Agora que o disco foi conectado à Controladora SATA da VM podemos clicar em OK para confirmar a configuração desse novo disco.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiaQ8dqQmxhgbx9wUrIKe69Bi56JKsUBUxJEmW-HtX-LCcIFDz5cBjR_sgnGWr0Zy3uXXY5YzR18UDj4CoJFsN9AFmiyB25DyxORsIL9FwFbGfKkmBQ9AamHbdaZrEu_X-AWgzgzzBye83oYoOh8iGmokWZazINBpJR_Yau3ps1O9pbHYhk4jrXyiJE_-AT/w665-h418/ADD_DISK_05.png)

Agora vamos ligar a VM, e na tela de login devemos acessar a opção abaixo dos usuários "Not liste ?"

Aqui poderemos informar o user root e a senha oracle.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgnvpAzOJiUW8bIZ6mkr_FnF-P6jawY_Rwf0YMTg-kVT9x_KZnlm90-x1MKORdTu5WJtsOLyUGC7CVx53wE4nYazt0incWlT5xRDBBqPBt3wWIVnzTmHOpnGuKvhMH3uh_CYpqWShD10M3vH3_e0tXXiSDijw-WdqYEYgFGlrpn59iXvMpW3q_eQ8UM0nj3/w670-h503/ADD_DISK_06.png)

Após logar com root vamos acessar os aplicativos e abrir o gerenciador de discos para configurar o novo disco criado:

Na tela Inicial, no canto superior esquerdo, clique em Activities, depois na barra lateral em Show Applications e depois em Disks:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi2Gs5HgbRamMiDc1-yT7wAvOgs17tEWbiQd_pNdwapGeFcLB8A6JC15xUqYNZTCRnegv3_CLf9BsRRuRRnDtoCQJgyNeOYPHasxVIXSkDHOUVVD6MWkoqemIxgUMovsRV753cjnhcO6VFtUhdq2uVWToutwkcjGM5Tj1FOV3_cJjvbF3zSCtXqP6lo10Zl/w672-h500/ADD_DISK_07.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjrrwL2MYThyphenhyphen6_wtGANNbkUV61_hDvWILt7qNOVw4HjCAZsDZn-hK5pEsCUT6mquOOvqDeAOqT6tPCNaxJOoLir3O0OWKIZNIRzPZclerxNz4D_QuFLNJcvs97FApqC4XFYZeoLyToxE30bnFAg-N3MDwVu-sSU6bMf2u7UWK__FipCscChehOq6Q8DNVwY/w673-h503/ADD_DISK_08.png)

Agora podemos ver os Volumes disponíveis e temos um de 32GB, se selecionarmos ele podemos ver que não temos nenhuma alocação dentro dele, se olharmos o primeiro poderemos ver que temos a alocação da SWAP, /, HOME e etc, as quais foram configurados na instalação do SO feito na PARTE 1.

Dessa forma vamos selecionar esse disco de 32GB sem alocação para criar uma nova partição dentro do Linux. Logo abaixo do Volumes temos um quadrado com símbolo de chave, clique nele:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgfsTEV_-eiBC2rdOcmwbQCmz9Q97Be6eEpl3FHcmO5SqAgBP2jTp_XJ9WFcH9lnoDSfZA2wPZlRXMTLX9ITNlI5Ro6X7RevxFkzmNdhCrYkHJxr6pw9Wag63IfFErV0pQZQWQGI2WfnbQU16dXoHnyV96k_6jNbQsNDi6jKTgWEp2NWh5Se2uWY5nweZxu/w673-h502/ADD_DISK_09.png)

No menu, selecione a opção Format Partition:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgLFTkT9z_tU9c0giDuP6sL55Jma5pquA8prkHLzjrr_gp8kvMw174iQG5GVxPAjbxdKywyrsTvUmdjFxmaZw2Byz5-iXdEAx-zTKr1h4VtyNMnFTufpcpkTlY6dBkIqbX06_GRWIKiIvfQt7KU7inWI591TUWUEVJx4XH2WyE58ZSmiB1U-SnsSUnKMVDv/w673-h507/ADD_DISK_10.png)

Agora vamos dar o nome de "u03" para a nova partição:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg-300BPeZpbsA1b3co1c1CTPyYH_R2F7usex4dOU6MSsvvC-tqLO5xEILSVJYQKRJCSm4z-VsG5B5QoWm0exLMIOVpyQf0sXBRNNfSmUNqCTrZyZGmru_HIxa-fRNR_OOxi0rrVKbquj9IlxrHCYSim5DOMq3XUGetUgawYsvpAjpO84AK1osS_Jou4bcE/w671-h497/ADD_DISK_11.png)

Agora vamos confirmar a criação da nova partição clicando no botão "Confirm", o disco será formatado e a partição "/u03" será criada.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg00RnR_Bp_PnN0OK_k_KHimcIBTwlYg9i7RQwKFd_62p4tc6If3g8V1bWOE_7YVaiYVK6nQQpu3Eyp24d-YgvTyUZjWQ8nkArZPZvC3AEX42FqBn958c_ybijiM6pjL4WnTn07q8acgivdJymG3kwezHFA2bY2AGdg7KiiS5gVbdqgT7XVLf749oeOazgJ/w672-h511/ADD_DISK_12.png)

Após realizar o processo acima vamos configurar para que esse novo File System seja montado ao iniciar a VM para não precisarmos realizar essa atividade toda vez que ligarmos a VM. Para isso vamos nas opções dos discos e em "Edit Mount Options" :

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjfXAKAFW5Tkh_ZrqoGwYUXbAmKr9GcEzxu82wbK-8xBB9UnnRVO3ffazgMJvhKM7DY9xPbsOF92JQmawySUAOvhlcosWmsnXJcuOOTYsyYyvFK-s_M3cEbGZak-ra1BghCr7NGbx1xiSNHNvS9khVkrvXipO5J96Dv3klgRAfFXgSHExD1YX9uEMKykLk4/w671-h503/ADD_DISK_14.png)

Marque as opções "Mount at system startup" e "Show in user interface". Certifique-se que no campo "Mount Point" está configurado "/u03" e salve as alterações:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjyy02Tf9z5uLeln-sngmun1VmEWIvj7FVL20ogaD63dOGu_H2y1tF4JUIlR7E1TnA0zqMm8mdUroxzueHdgiMvM_KNq6BeFzfDN9-bvG9H_a2-xGC_4paUacys9QTVUQM_kb4avAm9pnlbuRH0bKk9C1ytICdUvlvxYIMn4IZCs0d8VAI5N8yINlO0t1lk/w673-h505/ADD_DISK_15.png)

A configuração deve ficar mais ou menos assim:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjRNg3mN2LvfR6lpyxdJExtNRBm8xgpOdNq_9hnpn6FHXpQDhfGEL52o-BxjAQSeL16FLKy8jAPm7QyVrJ9w7ljY4sLka23kqN-C-uNZFWeW5pWScERgNwIz7o2QIdOMmQFrGw_u2kO1AFOzL7rK0N-1RR3trFs_SwG8D6bzTq2-qTHaLStTm6SW4817I2R/w671-h501/ADD_DISK_16.png)

Agora se acessarmos o SO com root podemos ver que temos o Mount Point "/u03" montado como esperado. Use o comando "df -h":

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhNQRsyvjlXIIfn8QWhY5g4m86wpmw2URCP4ikwymzNL188Ws3IwQg1Cc3P45cc00y0jnvQ_TLiS7Nr-9lpGGIKUbUmmG3jREHJEbe34ZUpvZ3fSFLNwCkM05K-UF7BOq-b0ihe_wqET_XJFXJ_ef2pGvF8yNRqbpWwojLX7XpXMPw0kkdbSIgjfybIj2Tm/w669-h424/ADD_DISK_17.png)

Agora dentro do file system /u03 vamos criar o nosso diretório de recovery Area e ajustar as permissões para que o file system pertença ao Oracle e ajustar as permissões de leitura/escrita/execução do diretório :

-  mkdir -p /u03/oradata/recovery_area
-  chown -R oracle:oinstall /u03
-  chmod 775 /u03

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjKBsQpylcz9tZAZtS3XylTmFH8uy6mHfc-LgenrE0HcH0btP7AOQ0y9xSLPRoLQWFKDyemWYbiAURAiKJYV9icXLKiagFXfQq3RHetggMVP7TyfaxWU4Fe5eBwuBGXk4-ob9tnF5MrFUJyY2IzEesNHa-vBRjEWxrMHbULkzdjDjbPyfZl8ubV_WdtyFgf/w668-h419/ADD_DISK_18.png)

Agora vamos fazer alguns ajustes em nosso PDB para que após um restart da VM o PDB inicie automaticamente assim que a instância for iniciada. Lembre, toda vez que iniciar a VM, cheque se a instância está iniciada, se não estiver, inicie a mesma conforme abaixo.

- Comando: "ps -ef | grep mon" -> Usado para listar o serviço "pmon" da instância que indica que a mesma está online.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgLFLx124JL0NzDpfcoSbCj5NFQJPcT-zsHooadBz0zLTo5eO_z6aJpkKGblm03WFIzk-WzQ7GdAxxyNusIo202IHKS30ANCu-zwXubdGpkQVRyAyULmDQejAyYTHCinhS__i1DpQo1NzH5tbGvmGpR8Kyw1ATjq2VLtaVDToBxMVikq5b9JF0sT5ANe7Li/w666-h544/STARTUP_RESTART_01.png)

Agora que iniciamos o banco, vamos ajustar para que o PDB inicie automaticamente. Com os comandos abaixo podemos ver quais os PDBs disponíveis, e qual o status de cada um deles, se estiver READ WRITE quer dizer que ele está aberto para leitura e escrita, caso esteja MOUNTED quer dizer que ele está apenas montado mas não aberto para leitura/escrita. Nós queremos que após iniciar a instância o status do nosso PDB seja READ WRITE. Dessa forma use o comando "alter session set container =" para nos conectarmos nos PDB e alterar as configurações:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgVQa3POWKbbny5tM6Q6-6NR9XAaW0IrKXfq4Sy1xuvDX7PsQMQ6AIM5UiuAD98mXgWNXNgAOelwShtCc_3axTrfLDaIz_5Sy0W3W9lKtDG4zeCctxg3FJZ2Um2-kDW7I2PjYC_0ay-lZWXlTs_WWtp1USTCmbHrZv3VnI7TaoSKb_-Tuux49s0p4-DLM33/w668-h441/ALTER_PDB_01.png)

Agora vamos iniciar o PDB e salvar o status dele, assim quando a instância for reiniciada o status READ WRITE ficará salvo e ele mudará o status assim que houver um reinício:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhY1ZWloAQkpeOgX4mFFuIdRDgNA3x9BN-Vn0KhwLpiOJb3ZKLpVSxg0nxlq7TkXqDNmfo6e26_erydjJi7h5uvmUUotu-R241WQL2htOLT_1uYKOqcn07jUEfF4viEweLDGO8fYhnMLuyAYhH8-SORqltiThRjr1eLwdT4gYBJ09lFRnBP6eR5c2b_vOso/w668-h111/ALTER_PDB_02.png)

Agora podemos realizar novamente o stop/start da instância para validar que após um restart o nosso PDB será aberto automaticamente:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEimj7hjjWf-l2hiWX05XAKAEESN4Q5N5kqZmpY4mkaaYrQEbPQAiyRdNTYXlrhO7b8rH2Jn7Vs7RtUyaX-0DYf6hVDBXzkkSRQbm1aEm-7qB7mi5WzWtsYIG0sRqy9zjl39r0jNosBN8CYxTK8bt6bNRtBF3X0Cc4_B9yNCnY66AFeTPJjrjDN6dTqeUWFH/w667-h515/ALTER_PDB_03.png)

Agora que fizemos esse ajuste inicial, vamos configurar o PDB para usar esse diretório "/u03" como a nossa nova área de recovery, onde ficarão armazenados os Archive logs, backups do banco e etc:

Vamos configurar agora os parâmetros "DB_RECOVERY_FILE_DEST_SIZE" e "DB_RECOVERY_FILE_DEST" o primeiro destinado ao tamanho da nossa área e o segundo destinado ao caminho onde ficarão armazenados os nossos arquivos de backup. Eu coloquei 20G para o tamanho mas esse valor pode ser alterado de acordo com a necessidade. Conforme recomendação da Oracle, quanto maior a FRA, mais útil ela é.

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgxBwOUm_1-cVLaifN87GEpjF8QYsDULMhUGaWjOMKnM1-tO128TQVcCgnijHfWo8CBg2_LbBbLg_NpoEKpg2tUHK5Dl-XWYuu2YZ1BDMoAQWU4JciLC3mWWY8duvK-xJ_cwv76PRKjlsbEPLp796aX3qCVluryO8cLedyCLaJqo4v6tcrRunJVAqMU7Cyd/w664-h556/FRA_02.png)

Agora podemos configurar para que os archives sejam gerados na FRA e ativar a geração:

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhog5P4vTDcIbY8LuYxNWyeaeiJmnEqUHzpUocPe6tHw2wdoK0iPqhi-p7SXQkuqUeFDBrxZeUIOCtsM155UYEl9H3BUkTSwVOHXzm6ctmsijxcj34t9Llqnggvgmnsz_P3FVLorXdHjlpk4U_71dpDq4QA-o_isjAlUYrmQmB3GKSnCPQ-CqOcitAre9gj/w664-h740/FRA_03.png)

![](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjXTigARgX11irn5_2i4a4YgJBSiIJQdPWNXvBehWGarH6u5q8-sczIskNCo4zFzhCth_7NUUtzB6NpAz-7t3WTpm8bjbjOejGYalZ-pu_M2t8K4suNMBivJvxHBfV2USRfQSKEA-rffFDPzhullikfyASeLRzPpn2PGfV8yBWSdaiJlrsvCS3Pbn4fOjFu/w665-h532/FRA_04.png)

Agora temos a nossa FRA (Fast Recovery Area) configurada e os archives gerados dentro dela como podemos ver na imagem acima.

Esses foram os tópicos abordados nesse tutorial.

No próximo tópico vamos configurar e explorar a ferramenta de backup RMAN.

Qualquer dúvida, deixe sua mensagem e ficarei feliz em respondê-la.

Thanks,

Pedro Vido
