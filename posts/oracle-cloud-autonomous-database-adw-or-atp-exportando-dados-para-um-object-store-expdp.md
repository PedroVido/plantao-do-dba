---
title: "Oracle Cloud : Autonomous Database (ADW or ATP) - Exportando Dados para um Object Store (expdp)"
date: 2026-04-05
tech: Oracle
topic: Cloud
summary: Este artigo demonstra como exportar dados de um Data Warehouse Autônomo (ADW) ou Serviço de Processamento de Transações Autônomo (ATP) na Oracle Cloud usando a...
draft: true
---

Este artigo demonstra como exportar dados de um Data Warehouse Autônomo (ADW) ou Serviço de Processamento de Transações Autônomo (ATP) na Oracle Cloud usando a utilidade expdp.

Pressupostos

Para que a exportação funcione, você terá que fazer uma conexão de um cliente Oracle para o banco de dados ADW ou ATP. Você pode ver a configuração necessária para fazer isso aqui.

A funcionalidade impdp do Oracle 18c introduziu o parâmetro CREDENTIAL para especificar as credenciais do armazenamento de objetos a serem usadas para uma importação. No Oracle 21c (21.3) também podemos usar o parâmetro CREDENTIAL com a funcionalidade expdp.

Precisamos de um bucket de armazenamento de objetos para exportar os dados. A exportação é suportada apenas para um bucket do Oracle Cloud Object Storage, mas a importação também funciona a partir de um bucket AWS S3 e do Azure Blob Storage. O artigo a seguir descreve como criar um bucket do Oracle Cloud Object Storage.
