---
title: Oracle Database - Iniciando PDBs automaticamente após o restart do CDB
date: 2026-05-22
tech: Oracle
topic: Administração
summary: Abaixo eu realizei o stop/start do CDB e podemos ver que o meu pdb ORCLPDB ficou em estado MOUNTED e podemos ver na dba_pdb_saved_states que não temos nenhum...
---

Boa noite, pessoal, nessa postagem vou mostrar um cenário um tanto quanto comum relacionado a containers. Já aconteceu de a máquina rebootar subitamente ou realizar o shutdown da VM para alguma atividade programada e após o restart do ambiente o banco estar de pé mas por algum motivo a aplicação não conecta? Pois é, isso pode acontecer em Bancos de dados Containers pois ao iniciar o banco, o PDB ou Pluggable Database inicia no estado MOUNTED. Dessa forma devemos abrir o banco para que o mesmo possa ser acessado. Aqui vou mostrar como salvar o status do seu PDB para que no próximo restart o mesmo inicie automaticamente sem a nossa intervenção.

Vamos lá...

Abaixo eu realizei o stop/start do CDB e podemos ver que o meu pdb ORCLPDB ficou em estado MOUNTED e podemos ver na dba_pdb_saved_states que não temos nenhum registro, ou seja, não temos nenhum estado salvo para esse PDB.

![](https://blogger.googleusercontent.com/img/a/AVvXsEj3rQ_eiYDewPNHqaf87t-n9MmT-bkFHJZQZih242EGB485kYb58B61hejc6bo6BCBmABrVu6Bz_buvx8en27VwtZS_Qo5VxjASebQufxPnOpvBaql6rsHYnxLG7In9aAYbbtT5zIeB2rxcZT-9KuqaEBZuKAGCG08tQ7V9oQ8kzQSsxWBroXhLQ0RsRbnd=w604-h323)

Agora vamos abrir o nosso banco para acesso e salvar o status dele para um futuro bounce ou restart:

![](https://blogger.googleusercontent.com/img/a/AVvXsEiOGG6Yg3lwy8l2pFhlbiikvLXKw2E33jaZa934aMWMeYMmDg32-7gaRAyJp6LyFTNxVIP-94AQOgOQDiTLku53o7aN3d003VuvcBP5JGBHzBntBSOuJWDksCg9AZOuY_g8oepnh4BE4Ieupdqzuhp-vrza4mQi7SLt_dm1LbP46Nhdk10eHELO635VnsVl=w613-h309)

Salvando o status na dba_pdb_saved_states:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjyq8Z5tYcVZP65q5GC88PgwrrkQE1lKddJNlqOayg3YErYEW85OJryk6v9-3ElgtshnQKMZlh5FmGk8npEs9cKILRBV2pLvJpU7q5TiswhsHwbrn_3uzOn_96u_tOhDs1TdD9PH7ShHtM03BcbBVqBkl_ShGywsU78bUTSF2AU62IlgKGFfnjGDDz_DYrJ=w603-h116)

Validando a criação do registro na dba_pdb_saved_states:

![](https://blogger.googleusercontent.com/img/a/AVvXsEjiCUQJHiQ43IHjjQrkWxXhu5OxwYQTnNAuv0auiQNoVkpQeGOAMtANspwLVVJuOBtL1xiqbyOxVkbx7gi4_ZbAJCzgmuE36QB5taQw7IX6BwJbEix3GSm_ywwHbE8MlVrwmZjlZpQHFI_cJd1gJCDM0HgI1TM4kyirSudsMr830I4w9myrrVLlmCiEaTkK=w611-h82)

Agora vamos realizar o bounce do container e validar a subida de forma automática:

![](https://blogger.googleusercontent.com/img/a/AVvXsEgdVi4OLmrHW91656xIjqz12p3Hm80iR3Daly6aQAmV0NG5z9g70IItsP5ErUcD0Tz3-5LGPgETy_aJB7T1w__di3eN630LPlr8wRib2hyAHw9afY3p5d6mCisvJmVpRnaikBU-SxvDFddLmlYRuSQtxHQ8gbwVA7BeUWth6Y197BGSOIlf5r3fhQCiUTD8=w642-h334)

Conclusão:

- Como reiniciar um Banco Container
- Como configurar o PDB na dba_pdb_saved_states

Material de apoio:

- [DBA_PDB_SAVED_STATES](https://docs.oracle.com/en/database/oracle/oracle-database/19/refrn/DBA_PDB_SAVED_STATES.html)
- [How to open the PDBS automatically when CDB restarts DBACLASS](https://dbaclass.com/article/how-to-open-the-pdbs-automatically-when-cdb-restarts/)

Agora toda vez que a VM reiniciar ou forem reiniciados o nosso PDB vai abrir junto, dessa forma evitando qualquer problema ou retrabalho. Espero que esse conteúdo tenha ajudado. Qualquer dúvida ou sugestão de novas postagens, deixo meu E-mail para que me enviem - pedrohvido@gmail.com.

Nos vemos no próximo post!
