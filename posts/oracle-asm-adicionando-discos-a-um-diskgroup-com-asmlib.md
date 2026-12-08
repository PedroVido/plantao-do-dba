---
title: Oracle ASM - Adicionando discos a um Diskgroup com ASMLIB
date: 2026-04-17
tech: Oracle
topic: Alta disponibilidade
summary: Para iniciar, devemos ter em mãos as informações dos discos disponibilizados pela equipe de Infraestrutura, geralmente a adição no ASM, criação do label do disco,...
---

Olá pessoal, nesse artigo vou mostrar como adicionar discos, em um Diskgroup para um banco Oracle RAC de 2 nodes, seja para o diskgroup de DATA, FRA ou RECO, o procedimento será aplicável.

Para iniciar, devemos ter em mãos as informações dos discos disponibilizados pela equipe de Infraestrutura, geralmente a adição no ASM, criação do label do disco, particionamento se necessário é feito pela equipe de infra, mas, já trabalhei em lugares que a responsabilidade por todas as etapas descritas acima fica a cargo do DBA, então dessa forma vou cobrir todos os passos para que o material sirva para todos os casos.

1 - Com as informações do disco, vamos validar se eles têm o tamanho correto, e estão corretamente apresentados no SO, abaixo os discos criados simulando um ambiente real

```
 mpathap (3600c0ff000647f7d4e2f376901000000) dm-21
```

```
 mpathaq (3600c0ff000647f7d4f2f376901000000) dm-22
```

Nesse exemplo temos o Diskgroup DG_DATA onde vamos adicionar 2 discos de 190G demonstrados acima, dessa forma vamos seguir realizando algumas validações

Disco disponível no SO:

```
Comando : lsblk | grep <disk name>
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEixFkX7pGiWRiVQcaFCMOeQ_vEG3dg4Fu-qo9EHODcpkFxZku1vJo0OTRAiSBNVWLsozjJojGG2vFNWq_xUM6QEjczxK4fzHCzuhlUNG2s8mpmYyPyR1CEvnlLGWRGNrkMl7G9aHwP8Cb46HjhfSUTqxM7U3Smwyzg90psSm0SCVtB3xqFtKBHxKDTkjODV=w621-h245)

Aqui pode se ver 4 entradas do mesmo disco, aqui estamos usando o Multipath para balancear o I/O entre o server e a Storage, e fornecer redundância. Comum em ambientes reais. Podemos ver que o DM (Device Mapper Multipath) está correto com as informações fornecidas e podemos seguir com o processo.

Outro tipo de validação é o permissionamento do disco, nesse ambiente para adição os discos são criados e disponibilizados com o root, você pode conferir no seu ambiente com o comando "ls -l /dev/mapper/*"

Validando os discos que iremos apresentar ao ASM:

```
ls -l /dev/mapper/mpathap
```

```
ls -l /dev/mapper/mpathaq
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEiEYi1RJMxxffwRCI_1QBR3xL4K28-1eWwXp4omnBnz4i53r4jLGb2e7A0PHwIAE3gXc2gMZp1gz4HXpbrsHuUhbCRrPIeD2jZTRvFhgDdaTADnchdFI953IwOWIXpPVudEFwCMTK2qfnsjtevLxrfA3EaFAf-o5m_1iEsPlUFBkhIswUwAqBuoMRbDckr5=w667-h95)

Agora vamos validar os discos que já temos atachados ao ASM para seguir a mesma padronização do ambiente,

Dessa forma, com user root vamos seguir configurando as variáveis de ambiente para o +ASM1 para usar o ASMlib:

```
. oraenv 
ORACLE_SID = [root] ? +ASM1 
The Oracle base has been changed from /home/oracle to /u01/app/oracle
```

```
[root@ol8-vm1 ~]# oracleasm listdisks
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEhmoNWIDIHLVuZxQhB1r-KL7rKtmDSYL29SHFsPWS5zsB_69m04oIcHxfU6rCleiBU47Nbi_2ff_mZ4Dn5pKeAkuFbbxZapzoiNM79Zt3QPw-xtjUqipsTtereSF4sXxXjLw5n96yS8T20xa3fjSLNRVdATWqyyIq4pTwp0TSzUxtw8P39wIWM2x2uzPkwx=w648-h109)

Temos 3 discos. 1 para DATA (DATA001), 1 para os archives (ARCH001) e um para a Recovery Area (RECO001)

Nesse exemplo vamos adicionar no DATA, então, vamos seguir o padrão e adicionar o DATA002 e DATA003.

Uma consulta que gosto de realizar quando temos vários discos ou em algumas situações validar, onde precisamos remover algum disco que foi adicionado temporariamente, onde ele lista os discos e o respectivo DM :

```
[root@ol8-vm1 ~]#   for d in $(/usr/sbin/oracleasm listdisks); do dq=$(/usr/sbin/oracleasm querydisk -d $d); dqn=$(echo $dq | cut -d[ -f2 | cut -d] -f1); dq1=$(echo $dqn | cut -d, -f1);
>  dq2=$(echo $dqn | cut -d, -f2); dev=$(ls -ld /dev/* | egrep " $dq1, *$dq2 " | awk '{print $NF}'); echo $d $dq $dev; done
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEjHaItVIiM1Xobkzb6TCY6u9sGYQUs8e2koy5ks7AIkP-v3V6RwE5I0EJvJY1kTFE3Cfw8KIhwag2gbL6A8vWr-Jtp-mBrIR_gWlsIwn1Hoyjqbu_74yFB0n8Wp3BOGJk7kmeR41CMXMos9bkaG-F8GUAbf4Pjyir_7hVaoFiiREFb4s2eFnLu2c1q1RplP=w660-h70)

Feitas as devidas validações vamos ver o tamanho atual do ASM para comparar com o tamanho após a adição:

Query:

```
set lines 9999
set pages 9999
SET SQLFORMAT
COL NAME HEADING "Disksgroup"
COL TYPE HEADING "Redundancy"
COL TOTAL_GB HEADING "Total GB" FORMAT 999,999,999,999  
COL FREE_GB  HEADING "Free GB"  FORMAT 999,999,999,999 
COL PERCFREE HEADING "Free %"   FORMAT 999.99 

SELECT NAME, TYPE, TOTAL_GB, FREE_GB, ROUND(FREE_GB/TOTAL_GB*100,2) AS PERCFREE
FROM (
	SELECT NAME, 
	       TYPE,
		   ( TOTAL_MB / DECODE(TYPE,'HIGH',3,'NORMAL',2,1) ) / 1024 AS TOTAL_GB, 
		   USABLE_FILE_MB/1024 AS FREE_GB
	FROM V$ASM_DISKGROUP
);
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEhPJMyLFVbJaApGqp7WnNzIlw0QR08mSzhtscvWq9ZCdc_HPLtUi7eTc0d-X4KDTI4Mz-uFNuYvnQay28BMrA_apMTDHF-xDKdoSTMHZfL4FodlG9USvQWV05CAJ8XyS1vpCa21bHrbUGM17NI4-9tLLMsmUs2BjkrvY9WqwMcGLHcaB0lryDwYb7sEkQ7S=w657-h134)

Agora vamos adicionar o disco ao ASM - (com root):

```
oracleasm createdisk DATA002 /dev/mapper/mpathap
oracleasm createdisk DATA003 /dev/mapper/mpathaq
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEh-xdMRu7MFjd1g5qlg3MzMUDKrkaY52NHNstolhuBLKgym9719R58_Iot6eB6UB_WEAmQFlpUFczen9-NSSfnPLtlA-ia-9OAtBAOYBKomK_QNPyidwA6ZvvyB1h6d6KuDRbdt0KWGOn1q3KbXokMAkcBC9KFrzefaNIpX2t8eCoQVLB_hYvtiWiumwBjW=w659-h146)

Agora devemos realizar o scandisk e listdisk no node 2 para o disco ser reconhecido em ambos os nodes, caso o ambiente fosse single, esse passo a mais não seria necessário.

```
1- ACESSAR TODOS OS NOS E EXECUTAR :
  oracleasm scandisks (root)
  oracleasm listdisks (root)
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEismk8cIf38TlrY5Sueau3a534gzMGDhfbPmmdzVjKiLeXAziLAzOhkIn-JdLlsvrAPSWeB_KR6q4sMYnRJzKNPPI_ZkjeRVRaPsE4cG9KNyyXhqSKSfrRrdG8nQ2fWiExu2SzMK7D35VjT7T8Rxa3K5PM7kRYWT1DD6_2iVlpexCRNDNYuKiMsqDjIz86i=w405-h217)

Agora vamos validar na instância do ASM se os discos aparecem como candidatos para adição:

logar no ASM - (com oracle) :

```
. oraenv : +ASM1
sqlplus / as sysasm

column path format a50
set lines 9999 pages 9999
select path,os_mb,header_Status from v$asm_Disk where header_Status!='MEMBER';
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEjoU9ijCRmQA-nIWjs_5JSyTH6-QqvgTOtaW2mG58aAmqlyNuEizE0nREBJTaHzbG5Tqk6YaSQWkftOWRQPJgdKL79O7O9PbFbHUuJctYFNs0ftEPmc7BhW_1TWloN0abOhdTUspIYePtz5h4Bw6OiWvMJXhWDUIzFCL5iBw3YHYPmvd9-9hbmFDA6uKVG1=w651-h157)

Agora podemos adicionar os discos com o comando:

```
alter diskgroup DG_DATA add disk '/dev/oracleasm/disks/DATA002','/dev/oracleasm/disks/DATA003' rebalance power 10;
```

Aqui coloquei o rebalance com o valor de 10, para deixar a adição e a redistribuição dos dados entre os discos mais rápido, mas isso demanda mais consumo de CPU e I/O, esse valor pode ser configurado na instância através do parâmetro ASM_POWER_LIMIT, um valor muito alto pode impactar a performance do banco, dessa forma, use com sabedoria.

![](https://blogger.googleusercontent.com/img/a/AVvXsEjt8Buor1m8jIAE5O47U7-NlwVz8h5IxI1_sj7KZohyHsmCoWWdvI2pYJJkXcP0NzgItNW7_u6plUt1HTt1fK1yAoaqvt_uaxnqnqqbtedrZzLnkKt5kUWILnUcHAYYULXs5WS22IEEIH6h2-p_XJ1EQ5aJqFN2U5jSgcZO4LOmmnyGoAOTTPLdWpZu5BSs=w669-h69)

O rebalance pode ser acompanhado pela consulta abaixo:

```
select INST_ID, OPERATION, STATE, POWER, SOFAR, EST_WORK, EST_RATE, EST_MINUTES from GV$ASM_OPERATION;
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEij9Z_emsO8NaHcPcFK0mPIZRwAzX4Hh___T8eD0MlLNDuaBnWFSokH3iztIjO3gOEaoERCEf1jktj7bQ_xmjZG6iMt1iq2W_PMhngt8jpbJOY8KzcKKpDWdYKyDwawrhk_VrRT42mdqJXI73lXMQoM3j855tMCaiNZV9cRmMG1AgBODmk64TvRclczXySI=w649-h124)

Pode ver acima que o processo está sendo feito na instância 1 e ainda não iniciou na instância 2, dessa forma por aqui pode ser validado o processo e o tempo estimado em cada instância.

Agora vamos validar o tamanho atual do Diskgroup com a mesma query usada anteriormente nesse artigo:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjVM2ZAA6__7vYzcKS5eb0TujnIFiA9WJt1luK8pgHJWRJrk33dtoG62HJM6H5KCE_FtnGmgJrjdjEF-JmJ69tlf0yr3-_hKbPK2qGifnM-uQZ0cnBdrgusJydr8FZwuA-bjU2j2pTtApHhUJUAQpIIZEDr_mGiErf2z0dQNP9PXEfiEGs9_nEeLjBsmHcj=w653-h102)

Agora temos o ambiente redimensionado para as demandas do dia a dia!

Conclusão:

- Como formatar discos com FDISK no linux
- Como criar, deletar e gerenciar labels com ASMLIB
- Como adicionar discos a um Diskgroup com ASMLIB
- Como adicionar discos a um diskgroup com ASMLIB em ambientes RAC
- Como validar o rebalance de uma operação de Adição

Espero que esse material ajude no dia a dia atuando como DBA. Caso tenha alguma dúvida ou sugestão de postagem, deixo aqui meu E-mail - pedrohvido@gmail.com para contato.
