---
title: Oracle Database - ADRCI (Automatic Diagnostic Repository Command Interpreter)
date: 2026-10-05
tech: Oracle
topic: Ferramentas
summary: O Repositório Automático de Diagnóstico (ADR) é um repositório baseado em arquivos para dados diagnósticos de banco de dados, como rastreios, dumps, o registro de...
---

Olá, Pessoal! Nesse post trago um guia de uso de uma ferramenta que todo DBA deve ou deveria conhecer, pois é de fato uma ferramenta essencial para análise de logs, incidentes e problemas, gerenciamento de arquivos de logs e quando abrimos um chamado no My Oracle Support ela nos ajuda a coletar as evidências necessárias em um piscar de olhos para entregar ao Support tudo que é necessário para que eles sigam com a análise do problema. Estou falando do ADRCI ou Repositório Automático de Diagnóstico em linha de Comando.

Mas qual de fato é a função do ADRCI ?

O Repositório Automático de Diagnóstico (ADR) é um repositório baseado em arquivos para dados diagnósticos de banco de dados, como rastreios, dumps, o registro de alertas, relatórios de monitores de saúde e muito mais. Possui uma estrutura de diretórios unificada para múltiplas instâncias e múltiplos produtos. A partir da versão 11g, o banco de dados, o Oracle Automatic Storage Management (Oracle ASM) e outros produtos ou componentes Oracle armazenam todos os dados diagnósticos na ADR. Cada instância de cada produto armazena dados diagnósticos sob seu próprio diretório inicial de ADR (ADR Home). Por exemplo, em um ambiente Oracle Real Application Clusters (Oracle RAC) com armazenamento compartilhado e Oracle ASM, cada instância de banco de dados e cada instância Oracle ASM têm um diretório inicial dentro da ADR. A estrutura unificada de diretórios da ADR permite que clientes e o Suporte Oracle correlacionem e analisem dados diagnósticos em múltiplas instâncias e múltiplos produtos.

  1- Como acessar o ADRCI ?

Assumindo que você está logado como oracle e com as devidas variáveis de ambiente setadas:

```
ADRCI
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEjtsB2vzvpQdPmWA3wMDl-yS3EdO0NeWbg4jw90dCAXTtyOVmitVcpw-kXVBUBXLPylNpgxJSTVojzikLtB2iM4G792XRG5w0EP5f6NDtH4OiwA9Tc-PCNy1yGg48ItYvwX1KAO7-svXR3psOYeLoXovKGyMBQ5XVOCaRA5sXqD25tuRZZVYpKHJNJdFeh_=w678-h218)

  2- Como sair do ADRCI ?

```
EXIT
QUIT
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEinru9D-sVztUrfkmlS7YP_pBGqTyoTm8L2ta2K68dxU4njoeBooWOO8zuX4qO-7CkYxfuE2Y6LuxPZo-BWqakx9fSNtZjNs2H8iB9Dus6l4v_RMqIcH0R_1y4cXn_TiF256AOV6PbR0SHBGVnTLWMsNJ-vIp6DgH6NHtSAVKH3IXNcOhDQ1AmPFXjiT6Xw=w674-h164)

  3- Acessando a lista de comandos disponíveis

```
HELP
```

Para obter ajuda para um comando ADRCI específico:

```
HELP command
```

```
HELP show homes
```

 4- Definindo o Home/homepath

Ao diagnosticar um problema, você pode querer trabalhar com dados diagnósticos de múltiplas instâncias ou componentes de banco de dados, ou pode querer focar em dados diagnósticos de uma única instância ou componente.

Para trabalhar com dados diagnósticos de múltiplas instâncias ou componentes, você deve garantir que as HOMES de ADR para todas essas instâncias ou componentes estejam atualizadas. Para trabalhar com dados de diagnóstico de apenas uma instância ou componente, você deve garantir que apenas a HOME de ADR daquela instância ou componente esteja atualizada. Você controla as HOMES de ADR que estão atuais definindo o caminho de origem ADRCI.

Ao logar no ADRCI ele te mostra qual o ORACLE_BASE a qual contém as pastas de cada componente atrelado àquele ORACLE BASE:

![](https://blogger.googleusercontent.com/img/a/AVvXsEhhVsnpnJmyY8QbqBOU5EhQIw4TU96qg99MaeS2YRP2f-t8D5wo_hOd5B9e-sRBwHtmXJ0h2Mlb4TQAEHSyuUURgttTvcR84Ez4UhZeI7qs5Wd1JsidPzGDc5B5GPuv1k8Qj66ON_2c28xG0NvVl9lE22qW8hzjKHIlKZTRyX8SrOBwbjwSzFS_aSSUtg6L=w662-h199)

Para configurar um HOME de ADR específico use:

```
SET HOME | HOMES | HOMEPATH <homepath_str1 homepath_str2 ...>
HELP set home
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEhpIEWFOBcO7E_mf_fDt5gLOJe0hyXaTZZmN1ifLzZ22zdD4OT39VfoL2dd79MVXvY3Uom-FpHYrSFNvm0kfFxfiYjBSIYVz5QuTNO9Jx8BRUkFa6fLIV5ZBy43l8-6eVMFFRSBf4bTyVSEO_KLOuhdXpBCmST39Qa9w5F1bddiRs6zTgwyHvOgIb147i-u=w666-h298)

  5- Visualizando o Log de Alert da home

```
SHOW ALERT
```

Mostra a última parte do registro de alertas (as últimas 10 entradas) da sua sessão terminal.

```
SHOW ALERT -TAIL
```

Mostra as últimas 50 entradas no registro de alertas da sua sessão terminal.

```
SHOW ALERT -TAIL 50
```

Mostra as últimas 10 entradas no registro de alertas e então aguarda que mais mensagens cheguem ao registro de alertas. À medida que cada mensagem chega, ela é adicionada à tela.

```
SHOW ALERT -TAIL -F
```

Mostra todas as mensagens de alerta para a atual HOME de ADR com texto da mensagem descrevendo um incidente:

```
show alert -p "message_text like '%incident%'"
```

Gera o registro de alertas, sem tags XML, para o arquivo . /u01/pcvido/MYALERT.LOG.

```
SPOOL /u01/pcvido/MYALERT.LOG
SHOW ALERT -TERM
SPOOL OFF
```

Isso exibe apenas mensagens de log de alerta que contêm a string 'ORA-600'.

```
SHOW ALERT -P "MESSAGE_TEXT LIKE '%ORA-600%'"
```

OBS: Se mais de uma casa ADR estiver atual, você é solicitado a selecionar uma única casa ADR de uma lista. O registro de alertas é exibido, com as tags XML omitidas, no seu editor padrão.  6- Visualizando Tracefiles

A seguinte instrução lista os nomes de todos os arquivos de rastreamento nas casas atuais de ADR, sem qualquer filtragem:

```
SHOW TRACEFILE
```

A seguinte instrução lista o nome de cada arquivo trace que possui a string em seu nome de arquivo. O sinal percentual (%) é usado como um caractere coringa, e a string de busca é sensível de maiúsculas e minúsculas. mmon

```
SHOW TRACEFILE %mmon%
```

Esta instrução lista o nome de cada arquivo de rastreamento localizado no diretório /u01/pcvido/temp e que tem a string em seu nome de arquivo: mmon

```
SHOW TRACEFILE %mmon% -PATH /u01/pcvido/temp
```

Esta instrução lista os nomes dos arquivos de rastreamento em ordem inversa ao tempo da última modificação. Ou seja, os arquivos de rastreamento mais recentemente modificados são listados primeiro.

```
SHOW TRACEFILE -RT
```

Esta declaração lista os nomes de todos os arquivos de rastros relacionados ao número do incidente 1681:

```
SHOW TRACEFILE -I 1681
```

  7- Visualizando Incidentes

```
SHOW INCIDENT
```

Esses comandos produzem versões mais detalhadas do relatório de incidente.

```
SHOW INCIDENT -MODE BRIEF
SHOW INCIDENT -MODE DETAIL
```

Mostra um relatório detalhado de incidente apenas para o incidente 1681.

```
SHOW INCIDENT -MODE DETAIL -P "INCIDENT_ID=1681"
```

Mostra arquivos de rastreamento para o incidente especificado:

```
show incdir 3713
```

Mostra todos os arquivos de rastreamento para incidentes entre 3801 e 3804:

```
show incdir 3801 3804
```

  8- Pacotes

Aqui uma breve descrição de como os pacotes funcionam no ADRCI.

O pacote incidente (pacote) é denotado como lógico porque existe apenas como metadados no repositório automático de diagnóstico (ADR). Não tem conteúdo até que você gere um pacote físico a partir do pacote lógico. O pacote lógico recebe um número de pacote, e você se refere a ele por esse número nos comandos seguintes.

Você pode criar o pacote lógico como um pacote vazio, ou como um pacote baseado em um número de incidente, um número do problema, uma chave de problema ou um intervalo de tempo. Se você criar o pacote como um pacote vazio, pode adicionar informações de diagnóstico a ele.

Criar um pacote baseado em um incidente significa incluir dados diagnósticos — dumps, relatórios de monitores de saúde e assim por diante — para aquele incidente. Criar um pacote baseado em um número ou chave de problema significa incluir no pacote dados de diagnóstico para incidentes que fazem referência a esse número ou chave de problema. Criar um pacote baseado em um intervalo de tempo significa incluir dados diagnósticos sobre incidentes que ocorreram nesse intervalo de tempo.

Quando você envia o comando para gerar o pacote físico, o ADRCI reúne todos os arquivos de diagnóstico necessários e os adiciona a um arquivo zip em um diretório designado. Você pode gerar um arquivo zip completo ou um arquivo zip incremental. Um arquivo incremental contém todos os arquivos de diagnóstico que foram adicionados ou alterados desde que o último arquivo zip foi criado para o mesmo pacote lógico. Você só pode criar arquivos incrementais depois de criar um arquivo completo, e pode criar quantos arquivos incrementais quiser. Cada arquivo zip recebe um número de sequência para que os arquivos possam ser analisados na ordem correta.

```
packageName_mode_sequence.zip
```

Por exemplo, se você gerar um arquivo zip completo para um pacote lógico criado em 6 de setembro de 2006 às 16h53, e então gerar um arquivo zip incremental para o mesmo pacote lógico, você criaria arquivos com nomes semelhantes aos seguintes:

```
ORA603_20060906165316_COM_1.zip
ORA603_20060906165316_INC_2.zip
```

A ordem para criar e adicionar dados a um pacote fica assim:

- Passo 1: Crie um pacote lógico de incidentes.
- Passo 2: Adicionar informações de diagnóstico ao pacote de incidente
- Passo 3: Gerar o pacote físico de incidentes

  9- Criando Pacotes

O seguinte comando cria um pacote baseado no número do incidente:

```
IPS CREATE PACKAGE INCIDENT incident_number
```

O seguinte comando cria um pacote baseado no incidente 3:

```
IPS CREATE PACKAGE INCIDENT 3
```

O comando abaixo cria um pacote vazio. Você deve usar os comandos ou para adicionar dados de diagnóstico ao pacote antes de gerá-lo.

```
IPS CREATE PACKAGE
```

Cria um pacote e inclui informações de diagnóstico para incidentes que fazem referência ao ID do problema especificado. (IDs de problema são inteiros.) Você pode obter o ID do problema de um incidente a partir do relatório exibido pelo comando. Como podem ocorrer muitos incidentes com o mesmo ID de problema, o ADRCI adiciona ao pacote as informações de diagnóstico dos três primeiros incidentes (incidentes iniciais) que ocorreram e dos últimos três incidentes (incidentes tardios) que ocorreram com esse ID de problema, excluindo quaisquer incidentes com mais de 90 dias.

O ADRCI também pode adicionar outros incidentes que estejam próximos no tempo ou em outros critérios com os incidentes já adicionados.

```
IPS CREATE PACKAGE PROBLEM problem_ID
```

Cria um pacote e inclui informações de diagnóstico para incidentes que fazem referência à chave de problema especificada. Você pode obter chaves de problema a partir do relatório exibido pelo comando. Como podem ocorrer muitos incidentes com a mesma chave de problema, o ADRCI adiciona ao pacote apenas as informações de diagnóstico dos três primeiros incidentes iniciais e dos três últimos com essa chave de problema, excluindo incidentes com mais de 90 dias.

```
IPS CREATE PACKAGE PROBLEMKEY "problem_key"
```

Isso cria um pacote e inclui informações de diagnóstico para todos os incidentes que ocorreram desde segundos atrás até agora. SEC deve ser um inteiro.

```
IPS CREATE PACKAGE SECONDS sec
```

Cria um pacote e inclui informações de diagnóstico para todos os incidentes que ocorreram dentro do intervalo de tempo especificado. start_time e end_time devem estar no formato ''. Esta é uma string de formato válida para o parâmetro de inicialização. A parte fracional () do tempo é opcional, e os delimitadores podem ser dois-pontos ou pontos. YYYY-MM-DD HH24:MI:SS.FF TZRNLS_TIMESTAMP_TZ_FORMATFFHH24:MI:SS

```
IPS CREATE PACKAGE TIME 'start_time' TO 'end_time'
```

Por exemplo, o comando a seguir cria um pacote com incidentes que ocorreram entre 05 e 30 de Setembro de 2026:

```
IPS CREATE PACKAGE TIME '2026-09-05 00:00:00 -07:00' to '2026-09-30 23.59.59 -07:00'
```

Excluindo um pacote:

```
ips delete package package_id
```

 10- Adicionando ao Pacote

Adicionar mais incidentes ao pacote. package_id é o ID do pacote a ser atualizado. Apenas novos incidentes dos problemas no pacote são adicionados.

```
ips add new incidents package package_id
```

Adicionar um arquivo específico ao pacote. file_name é o nome completo do caminho do arquivo. Você pode usar as variáveis se quiser. O arquivo deve estar sob a mesma base de ADR que o pacote. <ADR_HOME><ADR_BASE>

```
ips add file file_name package package_id
```

Adicionar o incidente 22 ao pacote 12:

```
ips add incident 22 package 12
```

Adicionar os três primeiros incidentes iniciais e os últimos três incidentes tardios com ID de problema 6 ao pacote 2, transmitindo quaisquer incidentes com mais de 90 dias:

```
ips add problem 6 package 2
```

Adicionar todos os incidentes ocorridos no último minuto ao pacote 5:

```
ips add seconds 60 package 5
```

Este exemplo soma todos os incidentes ocorridos entre 10h00 e 23h00 em 1º de maio de 2010:

```
ips add  time '2010-05-01 10:00:00.00 -07:00' to '2010-05-01 23:00:00.00 -07:00'
```

  11- Finalizando um pacote

Finalizar um pacote antes de enviar:

```
ips finalize package package_id
```

  12- Geração do pacote

Gerando o pacote físico (.zip):

```
ips generate package package_id [in path] [complete | incremental]
```

 13- IPS para gerar metadados do pacote

O nome do arquivo é um arquivo zip do pacote. Os metadados em um arquivo de pacote (armazenados no arquivo) contêm informações sobre a HOME do ADR, a base de ADR e o produto. metadata.xml

Use a opção para obter os metadados de um arquivo zip de pacote que foi descompactado em uma HOME de ADR usando IPS UNPACK.

A opção exige que uma casa ADR seja configurada

```
ips get metadata {from file filename | from adr}
```

  14- IPS Pack

Cria um pacote e gera o pacote físico imediatamente.

Cria um pacote físico contendo todas as informações do incidente 861:

```
ips pack incident 861
```

Este exemplo cria um pacote físico para todos os incidentes no último minuto, totalmente correlacionado:

```
ips pack seconds 60 correlate all
```

  15- IPS Remove

Remove incidentes e arquivos de um pacote existente.

Remove o incidente 22 do pacote 12:

```
ips remove incident 22 package 12
```

Remove um arquivo de um pacote existente:

```
ips remove file file_name package package_id
```

  16- IPS show

Lista arquivos incluídos no pacote especificado.

Mostra todos os arquivos associados ao pacote 1:

```
ips show files package 1
```

Lista incidentes incluídos no pacote especificado.

```
ips show incidents package 1
```

Exibe informações sobre o pacote especificado.

```
ips show package package_id {basic | brief | detail}
```

 17- IPS unpack

Desempacota um arquivo físico de pacote no caminho especificado.

```
ips unpack file file_name [into path]
```

  18- SELECT

Recupera registros qualificados para o incidente ou problema especificado. Seguindo algumas limitações:

- O comando não pode unir mais de duas tabelas.
- O comando não pode usar aliases de tabela.
- O comando pode usar apenas um conjunto limitado de funções, que estão listadas nesta seção.
- O comando não pode usar () ao unir tabelas.
- As instruções devem estar em uma única linha.
- A instrução não pode ter subconsultas.
- A declaração não pode conter uma cláusula. WITH
- Um conjunto limitado de pseudocolunas é permitido.
- Você não pode combinar chamadas de função. Por exemplo, a seguinte combinação de chamadas de função não é suportada: sum(length(column_name))

Existem outros tópicos referentes ao que não funciona ao usar o SELECT no ADRCI, eles podem ser encontrados no item : 19.9.9 SELECT do link abaixo :

- [ADRCI: Interpretador de Comandos ADR](https://docs.oracle.com/en/database/oracle/oracle-database/18/sutil/oracle-adr-command-interpreter-adrci.html#GUID-DF469A46-C74D-473D-A2F5-8E6DF50A0A03)

Alguns exemplos de select:

```
select incident_id, create_time from incident where incident_id > 1;
select problem_id, first_incident from problem where problem­_key like '%600%';
```

  19- Espurgando arquivos de ADR

Existem dois tipos de políticas:

LONGP_POLICY: É usada para expurgar os dados abaixo. O valor padrão é 365 dias (21900 min).

- ALERT
- INCIDENT
- SWEEP
- STAGE
- HM

SHORTP_POLICY: É usada para expurgar os dados abaixo. O valor padrão é 30 dias (1800 min).

- TRACE
- CDUMP
- UTSCDMP
- IPS

Exemplo de alteração dessas políticas. (O valor do campo deve ser definido em minutos.)

```
set control (SHORTP_POLICY = 300) - 5 Dias
set control (LONGP_POLICY = 3600) - 60 Dias
```

Caso seja necessário, é possível forçar o purge de dados:

Purga todos os dados de diagnóstico na atual casa de ADR com base nas políticas padrão de purga:

```
purge
```

Elimina todos os dados diagnósticos de todos os incidentes entre 123 e 456:

```
purge -i 123 456
```

Purga todos os dados de incidentes anteriores à última hora:

```
purge -age 60 -type incident
```

Caso queira purgar alertas, traces, também conseguimos:

Abaixo estamos purgando arquivos mais antigos que 600 minutos (10 dias).

```
purge -age 600 -type ALERT
purge -age 600 -type TRACE
purge -age 600 -type cdump
```

  20- Considerações finais

- Centralização de diagnósticos: o ADRCI permite consultar e administrar, de forma centralizada, informações de diagnóstico do Oracle, como alert logs, trace files, incidents e problems.
- Agilidade na identificação de falhas: a ferramenta facilita a localização de erros críticos, permitindo ao DBA analisar rapidamente eventos relacionados a falhas de instância, corrupção, problemas de performance e outros incidentes.
- Investigação e troubleshooting: recursos como SHOW ALERT, SHOW INCIDENT e SHOW PROBLEM ajudam a correlacionar eventos e entender a origem dos problemas no ambiente Oracle.
- Gerenciamento de arquivos de diagnóstico: o ADRCI possibilita identificar e realizar a limpeza de arquivos antigos por meio do purge, contribuindo para evitar o crescimento desnecessário do ADR.
- Automação operacional: comandos do ADRCI podem ser incorporados a scripts e rotinas de manutenção, reduzindo atividades manuais e tornando o processo de administração mais eficiente.
- Suporte ao Oracle Support: os dados armazenados no ADR podem ser utilizados na análise de incidentes e na coleta de informações necessárias para abertura de chamados junto ao Oracle Support.
- Melhor observabilidade do ambiente: quando utilizado em conjunto com outras ferramentas de monitoramento e diagnóstico do Oracle, o ADRCI proporciona uma visão mais completa da saúde do banco de dados.
- Boas práticas de administração: é importante estabelecer uma política adequada de retenção e limpeza do ADR, evitando tanto o acúmulo excessivo de arquivos quanto a remoção prematura de informações importantes para troubleshooting.

Conclusão:

O ADRCI é uma ferramenta essencial para o DBA Oracle, principalmente em ambientes críticos, pois simplifica a consulta, investigação e manutenção das informações de diagnóstico. Seu uso adequado proporciona maior rapidez na identificação de problemas, organização dos dados de diagnóstico, redução do tempo de troubleshooting e maior eficiência operacional, tornando-se um importante recurso para garantir a disponibilidade e a estabilidade do ambiente Oracle.

Referências

- [ADRCI: Interpretador de Comandos ADR](https://docs.oracle.com/en/database/oracle/oracle-database/18/sutil/oracle-adr-command-interpreter-adrci.html#GUID-DF469A46-C74D-473D-A2F5-8E6DF50A0A03)

Por hoje é isso pessoal, espero que esse conteúdo ajude de alguma forma e caso tenham alguma dúvida podem deixar aqui nos comentários ou me mandar via E-mail com Título da postagem, meu E-mail para envio de dúvidas e sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!!
