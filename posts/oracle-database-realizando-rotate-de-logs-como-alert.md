---
title: Oracle Database - Realizando rotate de logs como Alert
date: 2026-10-04
tech: Oracle
topic: Administração
summary: Nesse post vou exemplificar como realizar o rotate do Alert Log do Banco e do Listener mas pode ser usado para qualquer outro arquivo, apenas modificando o script.
---

Olá pessoal, nesse post vou comentar algo que parece ser uma simples atividade, que não tem muita relevância se tratando de ambientes Oracle mas que ajuda a reduzir chamados de fila e mantém padronizado o nosso ambiente, dessa forma conseguimos guardar arquivos muito antigos para efeitos de auditoria ou de investigação de problemas passados! Estou falando de rotate de alerts no linux como Alert log, Listener log ou qualquer outro arquivo que tenha uma alta taxa de atualização e eventualmente ficam grandes e em algum momento devemos expurgar e para isso, nada mais eficiente e seguro do que manter uma cópia de X dias para ter o arquivo em uma necessidade.

Nesse post vou exemplificar como realizar o rotate do Alert Log do Banco e do Listener mas pode ser usado para qualquer outro arquivo, apenas modificando o script.

1- Definindo a política de retenção

Definir o tempo de retenção é um ponto crucial onde devemos identificar qual a política ideal de retenção versus o espaço que temos no nosso /u01, isso vai nos ajudar a encontrar um tempo em Dias onde teremos a cópia do nosso Alert para uso futuro. Isso deve ser conversado com o cliente ou com quem usa o banco de dados para chegar a um tempo seguro a fim de manter as cópias.

Para esse exemplo vou usar uma retenção de 10 dias

2- Identificando os arquivos para rotate

Aqui identificamos onde fica o log de alertas do banco e podemos fazer isso usando o ORACLE_BASE ou podemos pesquisar dentro do banco na V$DIAG_INFO. Nessa view sistêmica teremos todos os caminhos de log do ambiente.

![](https://blogger.googleusercontent.com/img/a/AVvXsEgCALvc-SAO7lV347QBwLw8rcETA7-HX3k4c4hAwPICmIR7UAiYIB2di9OWvozapfoZYHS7D_CcsU8N6u1SLno2Y4CUCXYJSljzrvHH5VF6kx5gvr-xqhbmf6XbhZN-_SLZp5F4jz-LAbQhdW8OW1NRgNjPnVfvpqHyDKlPLu9yKmz_VL1vzVFRcSdjzNXr=w664-h188)

Identificando o ORACLE_BASE:

![](https://blogger.googleusercontent.com/img/a/AVvXsEhTETbXXc5RDLXknylNgQ_KFVYNO_Bdw2XizsuJJ0uGYbDM_p9pXz9Osz1XM--j3fTaS6WV5OKVyE2l1SuIKAEHaFehqJk2VMILiA9Kfm-zmrsJfADLmOcsvhXwukLPUdcJo9vUU19NF0GJfuEBsv65dGWOc31peTBOKEboLsIjis4hS-22CeOwnVaLKHSU=w627-h65)

Com o caminho do alert do banco e o ORACLE_BASE em mãos podemos seguir configurando o nosso script.

Caminho do alerta: /u01/app/oracle/diag/rdbms/orcl/orcl/alert

ORACLE_BASE: /u01/app/oracle

3- Configurando e executando o script

Abaixo o corpo do script Shell:

Alterar a variável ORACLE_BASE para a variável do seu ambiente coletada seguindo o passo acima.

A variável LOGFILE você deve configurar aonde você quer gerar o log da execução, no meu caso, /u01/app/scripts/log_alert_rotate.

```
#!/bin/bash
#####################################################
# CONFIGURACOES
#####################################################

RETENTION_DAYS=10


DATE=$(date +%Y%m%d_%H%M%S)
  
ORACLE_BASE=/u01/app/oracle


LOGFILE=/u01/app/scripts/log_alert_rotate/oracle_diag_cleanup.${DATE}.log

#####################################################
#####################################################
# LOG - EXECUCAO
#####################################################


exec >> ${LOGFILE} 2>&1


echo "=================================================="
echo "Inicio: $(date)"
echo "=================================================="

#####################################################
#####################################################
# PROCURA ALERT LOG - ORACLE BASE
#####################################################


find ${ORACLE_BASE} \
    -type f \
    -name "alert_*.log" |
while read ALERT
do


    echo ""
    echo "Processando ${ALERT}"


    ALERT_BACKUP=${ALERT}.${DATE}


    #################################################
    # ROTATE ALERT LOG
    #################################################


    cp "${ALERT}" "${ALERT_BACKUP}"


    if [ $? -eq 0 ]
    then
        gzip "${ALERT_BACKUP}"


        : > "${ALERT}"


        echo "Alert log rotacionado:"
        echo "  ${ALERT_BACKUP}.gz"
    else
        echo "ERRO copiando ${ALERT}"
        continue
    fi


done


#####################################################


#####################################################
# LIMPA ALERT LOG ROTACIONADOS MUITO ANTIGOS
#####################################################


echo ""
echo "Removendo alert logs rotacionados antigos"


find ${ORACLE_BASE} \
    -type f \
    -name "alert_*.log.*.gz" \
    -mtime +${RETENTION_DAYS} \
    -print \
    -delete


#####################################################

echo ""
echo "Fim: $(date)"
echo "=================================================="


exit 0
``
```

Agora com o script pronto, podemos criar o mesmo em um diretório de nossa escolha e executar para realizar o alert rotate.

No meu caso vou criar no /u01/app/scripts e dar permissão 755 para o arquivo:

![](https://blogger.googleusercontent.com/img/a/AVvXsEhrb6Ias7Y8dv6pm1UD_m6OlSzDEHJvsOTy16THTS_Ja-p-Kh2-r4XxKfELq4xWCqKAkNpKaB7nVDLgeSQ6vA-iaRXPjMT6uM9A1D1VdqMJlfQH59J4PZOzsBmRay2IlvOiV9P0B1sKWXtcKT5tsi-aWJ7-ZsGiSZsYAERVm9fwGsgw3EwciSVXTJO4pxqA=w651-h203)

Agora vamos validar o local do nosso alert antes da execução, podemos ver que temos apenas um arquivo com 312k:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjmO6XtMJ46exm1LP0FLOocgqAGcWgkTR4FfKqpYBrwluuZ4FtpQyq5py1q4o-PtdoXfH1WcswgFJ9IPY1dL4wCowRcOYUrzbzewu3tDyb0fE3xejMaOV8ui1JDTwBgbAniVJBMqNJNWLjxbO11JNXntUj8Q7gFflhOUX8gD4AWwD83CZN-kLuDtyXF_7T5=w651-h130)

Agora vamos executar o nosso script e validar que o rotate foi feito com sucesso:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjflHMZntfOfFvbKlk16j1xJI0hsYpxsgKxO3YnBQ46vhRkb7kPP0_ER22wNrcgiFOGwdoh1l4WS7mpftSuUV6vdFoG0kuzNCjX0b4HDiF_hJh3X6j6O5CLGmbNkoehrGeIMQnmBnPfl5Xys85EXN9lT3C0N3ee9XJuW93JQ2e564OGwu7QDp5-VyS5KG43=w651-h435)

Alert rotacionado com sucesso.

4- Considerações finais

- Facilidade no manuseio e arquivamento de logs
- O script faz rotate com base no ORACLE_BASE então, se houver mais bancos no mesmo base ele fará o rotate de todos os alerts dos bancos existentes, mas o script pode ser alterado para realizar em apenas um banco específico adicionando uma nova variável como por exemplo INST_NAME.
- O script também pode ser colocado na crontab para executar de acordo com a necessidade ou em execução isolada.

Tópicos abordados

- Rotate de alert log para Bancos Oracle
- Criação de script shell para execução de atividades em Oracle linux e Oracle databases
- Gerenciamento de permissões de arquivos no Linux
- Como identificar o ORACLE_BASE
- Como identificar os logs do Banco de dados Oracle via sqlplus
- Uso da V$DIAG_INFO

Por hoje é isso pessoal, espero que esse conteúdo ajude de alguma forma e caso tenham alguma dúvida podem deixar aqui nos comentários ou me mandar via E-mail com Título da postagem, meu E-mail para envio de dúvidas e sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!!
