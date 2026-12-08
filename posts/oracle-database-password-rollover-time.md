---
title: Oracle Database - Password Rollover Time
date: 2026-05-24
tech: Oracle
topic: Administração
summary: Explicando melhor o Password Rollover Time, se trata de uma configuração feita no profile do banco onde podemos configurar um tempo em dias (limite de 60 dias) onde...
---

Olá pessoal, nesse post vou mostrar uma funcionalidade nova no que tange ao gerenciamento de usuários e senhas no Banco de dados Oracle que está disponível a partir da versão 21c. Esse recurso foi backportado para o Oracle 19c na atualização de versão 19.12.

Explicando melhor o Password Rollover Time, se trata de uma configuração feita no profile do banco onde podemos configurar um tempo em dias (limite de 60 dias) onde será possível usar tanto a senha antiga quanto a senha nova para se conectar no banco de dados. Na prática essa nova funcionalidade foi desenvolvida pensando nas alterações de senha com mínimo impacto possível, sobretudo para ambientes produtivos e senhas de usuário de aplicação onde temos vários pontos para alterar a senha e podem ocorrer falhas de acesso em aplicações críticas, dessa forma configurando o parâmetro PASSWORD_ROLLOVER_TIME temos um período maior para realizar as devidas alterações de senhas em todos os pontos necessários sem a necessidade de perda de conexões e com impacto mínimo para a operação.

Dessa forma, vamos demonstrar na prática como essa nova configuração funciona.

Pré-requisitos - Versão do banco 19.12c ou Posterior:

![](https://blogger.googleusercontent.com/img/a/AVvXsEh9Gusx6y50Rka3Gn46HJ7h4lDPeCjSeyPluUpIauEGOQ4EoIWeGGXb6CLGx3py22ES5cAol3B-TBK21mPO3uraWIOQmnnNt12GAW_nJhQQWqZt1-ok3OX8B8MeyKK7BqD5g22cQgJEuTMhhQk-4Et2YKe4TJyO2LQ-ciWvg7kdaG3Qo7Y_Y1Zn5Le7iCER=w662-h178)

1- Criação de usuário TESTUSER1

```
conn sys/SysPassword1@//localhost:1521/pdb1 as sysdba

--drop user testuser1 cascade;

create user testuser1 identified by testuser1 quota unlimited on users;
grant connect, resource to testuser1;
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEirQ08TSC4IdL4gqomVG_RtKMRSkVelmdtQcOtyOh7tdEO-dzGfyAiJF13_rZXPCNIC-T-Al61AErZhKud6diXCwdhlOfVM83Q4myrzfnvFSvLcSEy0Kw3tRQK343IcjCu99rHDsHPSmE5ZKL1EOgrdhaqnGS4FPuHQceEDvpx4JzC0PC6HReHmrxBZqXzP=w681-h113)

2- Criação de um profile

Criamos o profile definindo o limite para 1 dia, e associamos o usuário de teste a esse perfil.

```
-- drop profile pw_rollover_time_prof;

create profile pw_rollover_time_prof limit
  password_rollover_time 1;

alter user testuser1 profile pw_rollover_time_prof;
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEhWJan4jtrNlBm-daP4lGPY6-DxNgvaIfCrR80PPAjpqYuWDGzVL7AUTa5rnn3g8Y-ZXgAFwvijqqwOMhq9uS5jlfT5IQt5hH0i97OJBIuxp47aJkovUhGaW2dWjB0PB76CZE6njuSoFsT1sRwn4KuhqWlS6SE2Pug872QF7URDx1Pb1L_7o-RIgBEXAeTf=w668-h144)

Também podemos alterar o limite de um perfil existente usando o comando. No exemplo a seguir, definimos para 1,5 dias.

```
alter profile pw_rollover_time_prof limit
  password_rollover_time 1.5;
```

***OBS: O valor mínimo é de uma hora (24/1), e o tempo máximo é de 60 dias*3- Como o parâmetro PASSWORD_ROLLOVER_TIME funciona ?

Com o parâmetro configurado no profile, e o user associado ao profile, podemos agora alterar a senha do user e testar o acesso tanto com a senha antiga e a senha nova:

Conectando com o user e trocando a senha:

```
conn testuser1/testuser1@//localhost:1521/pdb1

alter user testuser1 identified by newpasswd1;
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEiM0zO80mtrSXoenpIhxKSoK5t4K3c-f7mo0nvPsAYWC5lLR0ePp7pOx7ftPTA0s_sa0a5vodmcrYzcyC_TNyisZPwOGVYbp6RltbjkDI0yIIOhQLuzogjIL7yrDwCdw2D0W4MwSGrD1OnPKNiJMqWrVHrBiAfOsH6oAGjDnKHUrqXb9FObdVseZyM_FlCm=w661-h78)

Validando o acesso:

Nos próximos 1,5 dias podemos nos conectar usando tanto a senha antiga quanto a nova.

```
conn testuser1/testuser1@//localhost:1521/pdb1
Connected.
SQL>

conn testuser1/newpasswd1@//localhost:1521/pdb1
Connected.
SQL>
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEjJx86U7hL0iFoI0c7gvuPPeAiQeF5JPSA3Exrarmpg7vmVw7MUpOdRAvq2DBmHTtuz2yLTUFxkWwaVNGG9HIV0imiKKGIxXSySI_LvKT5JMsNc5s92gxuActn-a262eitGahOdG50Dek1YBRLSgEY67X3lJ5ZNsIfM5lRZKd1YONx75H_jZs8PdZy1VhQl=w662-h77)

Como identificar um usuário com esse parâmetro ativado ?

Podemos identificar usuário com a opção de password rollover ativo pelo seu status na tabela DBA_USERS, na coluna ACCOUNT_STATUS = OPEN & IN ROLLOVER.

```
select account_status,
       to_char(password_change_date, 'dd-mon-yyyy hh24:mi:ss') as password_change_date
from   dba_users
where  username = 'TESTUSER1';
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEh-E0sGawC4txL0xP3NDToSNGPBnVkXXkYOL_oAaqFOkqJjKNOPUZ6cb4EGrZaS5QjdiubdC7vLS9QYPowVygG1XKprxR8cElY4va1dcZ5Exvb-lMzFwCDo15rYymZgXi7HD_3UKg-xJ1L1FyZBH6kisoLTpqUq4VgRcSmboY3csnwjoZtdNKW7HBXNmtvh=w663-h168)

O valor do limite está disponível na dba_profiles, como qualquer outro limite de profile:

```
column resource_name format a25
column limit format a10

select resource_name,
       limit
from   dba_profiles
where  profile = 'PW_ROLLOVER_TIME_PROF'
and    resource_name = 'PASSWORD_ROLLOVER_TIME';
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEhMYX4EQJjMR7u6TePDG-E9wpFjFKvuWkofTUKKmCFVJ3sKouISD8RrGCHyiOaNuSl2SgsYigP2fr5w9Wy15BzzaEC0YEwCwgYdPRf4r6wUznc-bcntEDVAsAAq1F8lK3OTKetSr38alow7Oev93cd447HgRe_vj0kzrhFT9I5i8mlvjxuOAyYGI2yOc0FO=w664-h274)

4- Como desabilitar o Password Rollover

Definir o limite PASSWORD_ROLLOVER_TIME para 0 desativa a rotação gradual de senhas. No exemplo a seguir, definimos o limite para zero e recebemos erro ao conectar ao usuário de teste com a senha antiga.

```
conn sys/SysPassword1@//localhost:1521/pdb1 as sysdba

alter profile pw_rollover_time_prof limit password_rollover_time 0;
```

![](https://blogger.googleusercontent.com/img/a/AVvXsEh_McpTWjbBKQT8UTcnIJ9TWHbgUB3i_cXbmapq8sYUKGGXh74AkV5PhyK6diEaBDPvqWy_oQOzNUaJuBsQTJ1J7z3grbw3EDVJxzOO3qTNj2Z4R3sPA1cP47W99zsbTiEzgzI_cf3OGzm1SM3BryfT96YvsxClKC7Wwi3KuZPjR6CN6Lg9F4NTtwhSaYVT=w668-h194)

Apenas a nova senha é aceita agora:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjI8MBrwKFcjQsHdynefS_mGtRXeSBgoUjUtotQdmdXYx_bJ2YrMILganXhZupJoV31pI9Vv_gUXfWUC_5akvt35I9C4inW8hNYVQFr1HvSB_gQzUukeyug-GXma888rHmQEk0ePaQYloPh0zYp9LypD7QY_lTtocs7M2OMae2nDMPdwfKZddR2FA9b9OdR=w664-h58)

IMPORTANTE

Caso a senha antiga seja comprometida e seja necessário desabilitar o rollover para evitar acessos usando a senha antiga mas queremos reabilitar o rollover gradual para futuras mudanças de senha, precisamos garantir que tenhamos ao menos uma tentativa de login entre desabilitar e habilitar o rollover:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjGeQ4Fc5VRrBzCXElzVzHSAIpOnXzCV_KOZL3ez1OPKSbvsOo2gZTSl-HWi2J3bf9oYNMNRXnUq50BTQZDhx_m5Y6Td-bhyOaAVjKLkn_5WXr1bUpFhEBtsFfwP1BI20ddpvOZYilnL5tkzyD31yhSpnQtTMPCPsjuiGsQv52Lbx9-YVXVfhTYce4fBOcg=w663-h204)

Como podemos ver acima, eu alterei o valor do parâmetro para "0" , logo após realizei um teste com o user antigo e o novo, após isso eu alterei novamente o valor do parâmetro para "1.5", alterei a senha do user e após isso o rollover foi ativo novamente.

Conclusão:

- Como configurar o Password Rollover Time
- Como desativar Password Rollover Time
- Como gerenciar usuários em bancos de Dados Oracle
- Como gerenciar profiles

Material de apoio:

- [Tempo Gradual de Rolamento de Senhas de Banco de Dados (PASSWORD_ROLLOVER_TIME) no Oracle Database 19c e 21c - ORACLE-BASE](https://oracle-base.com/articles/21c/gradual-database-password-rollover-time-21c)
- [Set up Gradual Password Rollover in Oracle Database on Oracle Cloud Infrastructure](https://docs.oracle.com/en/learn/ocidb-gradual-password-rollover/index.html#task-4-change-the-user-password)

Por hoje é isso pessoal, espero que esse conteúdo ajude de alguma forma e caso tenham alguma dúvida podem deixar aqui nos comentários ou me mandar via E-mail com Título da postagem, meu E-mail para envio de dúvidas e sugestões de novas postagens: pedrohvido@gmail.com.

Vejo vocês no próximo post!!
