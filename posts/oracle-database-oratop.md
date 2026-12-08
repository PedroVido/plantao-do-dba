---
title: Oracle Database - ORATOP
date: 2026-05-22
tech: Oracle
topic: Performance
summary: Dessa forma vou demonstrar como acessar o ORATOP, ler os dados e como filtrar os dados de acordo com a necessidade ou problema a qual queira investigar.
---

Olá pessoal, nesse post vou comentar sobre uma ferramenta muito útil no Oracle que muitas vezes é esquecida mas que é muito poderosa quando se trata de análise de performance, saúde do ambiente e identificação de Gap em ambientes Oracle. Ela pode ser usada tanto em ambientes RAC como em Single Instances, se trata de uma interface de texto semelhante ao "top" no Linux. Estamos falando do ORATOP. Essa ferramenta nos possibilita monitorar o banco quase que em Real time.

Dessa forma vou demonstrar como acessar o ORATOP, ler os dados e como filtrar os dados de acordo com a necessidade ou problema a qual queira investigar.

Caso você não tenha o ORATOP nem o TFA instalado, abaixo deixo o link da nota onde você pode encontrar a orientação para download e instalação do TFA que contém o oratop como uma ferramenta da sua suite.

Link Oratop/TFA Download: [Knowledge Article](https://support.oracle.com/ic/builder/rt/customer_portal/live/webApps/customer-portal/?anchorId=&kmContentId=289690&page=sptemplate&sptemplate=km-article)

Partindo do pressuposto de que o Oratop standalone ou o TFA já está instalado no ambiente, vamos seguir com o nosso tutorial.

1- Acessando o ORATOP:

Para usar o Oratop pelo TFA use os seguintes comandos:

```
oracle$ tfactl oratop -help
Usage : /opt/oracle.ahf/tfa/bin/tfactl.pl [run] oratop -database
Options:
-database Database name to run oratop
: default will be / as sysdba. Specify a different user using
{username[/password][@connect_identifier] | / }
[AS {SYSDBA|SYSOPER}]
connect_identifier: host[:port]/[service_name]
:
-d : real-time (RT) wait events, section 3 (default is Cumulative)
-k : FILE#:BLOCK#, section 4 lt is (EVENT/LATCH)
-m : MODULE/ACTION, section 4 (default is USERNAME/PROGRAM)
-s : SQL mode, section 4 (default is process mode)
-c : database service mode (default is connect string)
-f : detailed format, 132 columns (default: standard, 80 columns)
-b : batch mode (default is text-based user interface)
-n : maximum number of iterations (requires number)
-i : interval delay, requires value in seconds (default: 5s)

e.g:
/opt/oracle.ahf/tfa/bin/tfactl.pl oratop -database testdb1
/opt/oracle.ahf/tfa/bin/tfactl.pl oratop -database testdb1 -bn1

/opt/oracle.ahf/tfa/bin/tfactl.pl run oratop -database testdb1
/opt/oracle.ahf/tfa/bin/tfactl.pl run oratop -database testdb1 -bn1
```

Para acessar o ORATOP standalone devemos acessar o $ORACLE_HOME do ambiente, o mesmo vai estar na pasta "$ORACLE_HOME/suptools/oratop":

![](https://blogger.googleusercontent.com/img/a/AVvXsEiiOrY-KJA8lcdXjzeEeSXJW1sUKcCLRGJPIcPqqSzXtWcKAayCxSLeetb9RJOLfwf86oCllcrCa3ro9Ib0UFitDGpoW-fXvzfRdz309hlrUnOqRbRGc-8FqdTZnjyiZcgq7aCyGgb12gKs9peu08iTzPJSZ2o4N5-L_Nc1AjRL5veqm7TfgNM3jjm5ktex=w677-h118)

Caso tenha algum erro para acessar o ORATOP, exporte corretamente as variáveis de ambiente conforme abaixo:

```
$ export ORACLE_HOME= 
$ export LD_LIBRARY_PATH=$ORACLE_HOME/lib 
$ export PATH=$ORACLE_HOME/bin:$ORACLE_HOME/suptools/oratop:$PATH
```

Agora, para acessar o ORATOP podemos fazer de várias maneiras, como Sqlplus, tnsnames ou até mesmo com TWO_TASK.

Para mais informações sobre a função TWO_TASK, deixo o link abaixo:

[TWO TASK - Oracle FAQ](https://www.orafaq.com/wiki/TWO_TASK)

Conectando via Sqlplus:

![](https://blogger.googleusercontent.com/img/a/AVvXsEhaM5P2ZWi1KuCxKpRCSkwgk_QoVMDkREIm2rLx-g9y7MOEh0-dPkSlFsU4raqUMNVIFtI21LUvJNpnQgnI0LKljLZs2b6u2yA8ThQkB5ZCqbGwPV7GvM-VXV_bZQG-mkY9q-k78D__l3BEWrJThD2RjJjEjb3onOsfkttzuMxiFja8o8ZAZ6T4KQmyFV0C=w657-h93)

Aqui usamos a credencial SYS as SYSDBA semelhante ao login via linux no Sqlplus, sem segredo.

Conectar “ / como sysdba“ é permitido apenas para conexões bequeath. O banco de dados remoto requer a configuração do parâmetro “REMOTE_LOGIN_PASSWORDFILE” juntamente com a disponibilidade de um arquivo de senha do Oracle.

Conectando via TNS_ADMIN:

Minha entrada TNS para conectar no ambiente previamente configurada o arquivo tnsnames.ora:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgQYBK13tFvuV3JfUUjXQ4Zl62JFMYrA1u7S2ysFtqyh0Hw-hx9LoP9KThHN0jX571Wj4quEPH5Qdpjx2H5jfvRa_TBSGZfI4XYPRSOsv-PoyzmKfwrpjIBajpXv4l6QnpbzGpX4HX0GrMZxXGXxbY6pKOi8EK9IfGoVJFBgThfgN9Bdq4isLinJ_Q5dWCM=w662-h172)

Podemos passar apenas o Alias do TNS e o comando fica assim:

```
./oratop ORCL as sysdba
```

E podemos também passar no formato "host:port/service" e o comando fica assim :

```
./oratop sys@ol8-vm1.localdomain:1521/orcl as sysdba
```

Será necessário digitar a senha do sys para realizar o acesso mas essa ferramenta nos ajuda a conectar o oratop em bancos remotos via TNS_NAMES o que facilita o acesso a vários ambientes de maneira mais rápida.

Conectando com TWO_TASK:

O TWO_TASK funciona como uma variável de ambiente usada para especificar o Remote Oracle Service padrão, dessa forma configurando ela, podemos usar o oratop sem passar a informação que direciona o acesso ao banco.

Vou limpar a variável oraenv e configurar a variável TWO_TASK e realizar o acesso:

![](https://blogger.googleusercontent.com/img/a/AVvXsEihe9jx9WUmp1dDZBfnY3j_b3Bw3aG57Re5qzS6k5fvRJMjxHee2hoSnrofrPXNUPddvskBEBBFRMKhvcQ7KjnRpx55vsVJkuVaNh0K9tlGh0IIf80QZF_0NRGrKG2DSUtHr6KtfrkDGiIZhyusY_MiaQHX-foYsUDZ90K41KkVPGhPt5Qm95QUs0wyi-kl=w662-h360)

2- Lendo e entendendo o ORATOP.

Abaixo temos um resumo das funcionalidades do ORATOP:

![](https://blogger.googleusercontent.com/img/a/AVvXsEhZ3v5bh_yvFhC3Vk5d6QBmcJ1jEBBRzGhG5vTtbcwUBfh2xlU_8Xf8YwCtnYxb22xFQjOpghNX6j2o6ZNMFHDi_8klVQkFnfjcrCd3vT8S3xkvVuJNEHAxDZ-WU44y2_0xqRRzGoTWtIjN5-xxGZtaYl0qOudxylsZAx92MJOIwtn1toy52IizlRwu6baU=w665-h449)

Modo interativo:

No modo interativo podemos navegar pelas opções realizando o login no ORATOP e digitando "h":

![](https://blogger.googleusercontent.com/img/a/AVvXsEj4jvCKkQ5oPONGI8cp3qabf21J86o911Ewjccmc7hOQXxBiGje-wZfNiuKT-5wXxWFmvdSbAAwxll4o9AMG7oiX8NIAFWJLGgQE4AuifziX7eQCOLdnLzx-Tci-2hrVHUM1KA8kGv3j77Rdfg6HbVQAM38R9QY9_Fmxcq5IWd7SUfpRYa_NxOTQHAwDoU6=w663-h456)

Batch Mode:

No modo Batch as informações são mostradas no texto como um script executado no ambiente.

![](https://blogger.googleusercontent.com/img/a/AVvXsEiuX4QZ-I6CI0982xOvFFyCYwEz2b8Tgij_pxIEjJFyNk6iv49q-BaRj8soD35nn_tmYEywGhqrxrWzL5RBHI46vup6xaVA6eQzuo0nZPxcvTNXh5JTZCtJxgZtLhvOL9ymLr3TlGJPWQHOzel-MZNXcU2XoY7JLPL4AWSIN3ayZEV_stjLWDI-GyD2r3dN=w664-h386)

Pontos importantes quanto às informações mostradas no ORATOP:

- Valores que aparecem em cor VERMELHA: Valores sinalizados e destacados em cor vermelha são apenas um destaque de aviso.
- Cabeçalho "archivelog" e "er" (incidentes): Esses dois valores são estáticos, eles são adquiridos apenas uma vez no início da monitoração. Eles não são atualizados automaticamente porque o primeiro acarreta uma consulta recursiva cara e o segundo adiciona esperas ao banco de dados de diagnóstico
- Cabeçalho %DCP: A coluna “%DCP” (na seção 2) é o uso de CPU da instância do banco de dados como %CPU do host
- Listagem de tablespaces: Uma lista de todos os tablespaces (cdb e pdb) pode ser obtida online pressionando a tecla 't'
- Eventos de Espera (seção 3): Pressionar a tecla 'r' no teclado alternará a seção de eventos de espera entre Acumulativo e Tempo Real. Para C, as estatísticas mostradas são a acumulação desde a última reinicialização do banco de dados
- Exiting: Para encerrar o programa de forma adequada, o usuário pode pressionar as teclas do teclado: "q" ou "Q", ou a tecla Esc. Um Ctrl+c para abortar forçosamente. Em todos os casos, o logout adequado do banco de dados é realizado
- Usuário sem privilégios: Um erro típico encontrado por um usuário não privilegiado ao se conectar ao banco de dados usando a ferramenta é “ORA-00942: tabela ou visão não existe”. Para permitir que o usuário não privilegiado use o oratop, o administrador do sistema com função de DBA pode conceder a seguinte permissão: “GRANT SELECT ANY DICTIONARY TO ;”
- Instância de banco de dados Standby ou montada: Instância Standby - pressione a tecla “t” para “INFORMAÇÕES DO TABLESPACE” não retornará nenhuma linha. Motivo: BUG 27841703. Instância MONTADA – Seção 2 mostrará inst_id destacado em vermelho. Motivo: As estatísticas necessárias não estão disponíveis até que a instância seja aberta.

Opções relevantes do ORATOP:

Opção "f": Muda o display dos dados entre os modos Standard (compacto) e Detailed Format :

Standard :

![](https://blogger.googleusercontent.com/img/a/AVvXsEgcnyKVl0n4RfK0TKRsgguvk2PDJ-KNFJIZg_rDEdef4Ya8DqTErqz8lrHhZKTK58g9KqniknuG61yV2GtSZyk1_xfcueqRpqTE05vkrkLZGp91s4BXnOpAG6Z4yeqDn6auP-K1XQXhfLUlcbMJwIIX1WZb1TDO8qjo0EU_FKPARejPcLFvcDF0yGBZtTIg=w655-h248)

Detailed:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjTjldmA7XqtbridDvBzpcasEsK46r4-U4AWZnDS07Vpt3tx2ju5kfrZYMcq2r3qsOBEb-c7nEhYaT67IdM23cYFZ5UPI65zLN0_QwJGeHQcKB-aexLAYFYCoT_VdUvImnWpgh1tZPOwdNS--1dtgoglTUBFcHNtFGaKP03N1mKv7grgKolKY3QVhsDhB81=w656-h144)

Opção "x" - Mostra o plano de execução da consulta a qual se deseja analisar, é necessário informar o SQL_ID :

![](https://blogger.googleusercontent.com/img/a/AVvXsEgGTCzNhGLqBFeimA3rUZU_Z-cH_pcHGxTQjG7I6kgrNTz-h50a53gWrK0XTer4fJhfVvL9NZbibnnBxml0ih65uuLUXHo9RLhl9kRlSO0aDPB2pkif6LNUxBWmaXo3IrzE_rQUTsDZ8EosWZiJnwsVIaGJa29zW9NCznwttEtsgQlh8TnZmXlk70KQ2wOH=w657-h773)

Opção "t": Mostra as informações de tablespaces:

![](https://blogger.googleusercontent.com/img/a/AVvXsEhtTy-cvTzKD39Nwfn7gEh5f9C3COmel6nfcoZuG0XNayNmLEjt2LkKkSbQO-VBMRfPn0TO0qOPBqs06FcGA-OpibRV3M0wAWb-oVyAah0z-zgnlNThuHRD8hef8UU2KgBmYF88Yg7HRcivtR7lTaHbtepYx2eCrHMzG11OEqzUIi1pSq9fclvGFf6DxOi4=w657-h456)

Opção "i": Muda o intervalo de refresh dos dados, em segundos. Ao digitar "i" no teclado, será solicitado o tempo desejado para o refresh, no exemplo abaixo o refresh está sendo feito a cada 20 segundos.

![](https://blogger.googleusercontent.com/img/a/AVvXsEj6nDzw8AoF2Aau84xmMReuZlYYAF3XEim_jROVAvX8ialtpbbIwuvWofiplFEvpTX1oKQ2ndyp9oJJJzP8qXO0z8Qgm8zjZ1eme4RHUgA4x_bBa_xqdKNSuScxX0cP4RHGrCGCxu47gP0psFYnfAgKgsp60rTYHo9pV4cZG4XKwqaZlE5BarDI86NARvdb=w658-h300)

Você também pode iniciar o ORATOP já com um valor de intervalo novo usando os comandos de inicialização com a flag "i":

```
./oratop -i 10 / as sysdba
```

Opção "p": Mostra detalhes dos processos no banco de dados:

![](https://blogger.googleusercontent.com/img/a/AVvXsEiOb3l0_vEFg61nGAwtd2MNR9Ib5_shGeNY9fEa1rU_ThWYiLf3HUgNpSiEIvverQ6Qi4lIUDfflUmchwN1GNMQ4uGvC2JL4gvKWStB5GV2TbMAGobng_cUzNQceqCClDTXXhYL0kpWDqgW6YQWfagKVinCz1_CvtGd3ztxk9cIXlVFw9-jlWyuTxfR5jmP=w658-h224)

Opção "m": Alternar os campos de sessão [USERNAME/PROGRAM] & MODULE/ACTION

![](https://blogger.googleusercontent.com/img/a/AVvXsEj_PiCco2A10MpHvmWawK-fBHeQe-AOI0hbjF38UUz_jZVAj2vzTyrYabU1DSUBxvKgIt9RRdsguS02J8SMMRdZTX7wb1zhw7BZAqhBsUCXE-xwinAcMyuUWo_rvR9mea1O-aVaURswjhuykKyVdMhjfBaX6NercjZmj8Gwgy1hT0AkfxBOM_JZXQ6V_8iu=w650-h266)

Opção "r": Altera os dados do gráfico entre Cumulativo e Tempo Real:

Cumulativo:

![](https://blogger.googleusercontent.com/img/a/AVvXsEhGvmNMaTTBdfbW8qgIk_wFlFYZIEjvfDGLTUSBTqeQeo60ndH50c3STf9LmD1a7kynal8VWR7D66rIAGZNI_8u38mIiMqG9Ae8M722Vfm0Q-un1spr1t7Se-Iv5by2f00U7gK9tyZEe6kvnSsjCjvD1gYewSJP2TYi-RGqti33olOzh-Cu8HD4-QmVFvhH=w657-h259)

Tempo Real:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjpcWCj4D1vAdvxY9wRATDQyVA6h-ip2SOZgql22ZVdTG4xBSIZobomZXxic-g5gIBYF7toKBQBGwq4aMdWlSSOMBH2njenlySUv1FiMeha3DAfhW17-VsBQNOV7CHsStF4v_Bw-W-AeVcx4Zqirg4qi6cM4gPt96Mj7zXa1zoU30zjhOoZ6gMy7pA9r3jg=w656-h269)

Esses são os comandos que mais uso no oratop para analisar ambientes diversos mas com a opção "Help" você pode obter a lista completa de comandos conforme evidenciado acima.

Conclusão:

- Como configurar o ORATOP standalone
- Como realizar o login no ORATOP standalone
- Principais comandos do ORATOP

Material de Apoio:

- [Oracle Trace File Analyzer (TFA) - ORACLE-BASE](https://oracle-base.com/articles/misc/trace-file-analyzer-tfa)
- [How to use oratop tool for oracle database monitoring](https://dbaclass.com/article/use-oratop-tool-oracle-database/)
- [Oracle Autonomous Health Framework User's Guide](https://docs.oracle.com/en/engineered-systems/health-diagnostics/autonomous-health-framework/ahfug/index.html)
- [Oracle Database Performance Tuning Using oratop](https://www.oracle.com/a/otn/docs/database/ahf-performance-tuning-using-oratop.pdf)

Por hoje é isso pessoal, espero que esse conteúdo ajude de alguma forma e caso tenham alguma dúvida podem deixar aqui nos comentários ou me mandar via E-mail com Título da postagem, meu E-mail para envio de dúvidas e sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!!
