---
title: "MySQL: backup e restore com mysqldump"
date: 2026-12-09
tech: MySQL
topic: Backup
summary: "Como fazer backup lógico consistente com mysqldump, restaurar um banco ou uma tabela, guardar credenciais com segurança e por que testar o restore."
---

O `mysqldump` gera um backup lógico: um arquivo com os comandos SQL para recriar objetos e dados. É simples, funciona em qualquer versão e atende bem bancos de tamanho pequeno e médio.

## Backup de um banco

```bash
mysqldump -u backup -p \
  --single-transaction --routines --events \
  --databases loja > loja_$(date +%F).sql
```

O que cada opção faz:

- `--single-transaction`: gera um backup consistente de tabelas InnoDB sem bloquear a aplicação.
- `--routines` e `--events`: incluem procedures, functions e events, que não vão no backup por padrão. Os triggers já são incluídos por padrão (`--triggers`).
- `--databases`: inclui o `CREATE DATABASE` no arquivo, o que facilita o restore.

Para economizar espaço, comprima durante a geração:

```bash
mysqldump -u backup -p --single-transaction --databases loja | gzip > loja_$(date +%F).sql.gz
```

## Backup de uma tabela

```bash
mysqldump -u backup -p --single-transaction loja clientes > clientes.sql
```

## Restore

```bash
mysql -u root -p < loja_2026-12-09.sql
gunzip < loja_2026-12-09.sql.gz | mysql -u root -p
```

Para restaurar uma tabela, informe o banco de destino:

```bash
mysql -u root -p loja < clientes.sql
```

## Guardando as credenciais

Evite digitar a senha na linha de comando, porque ela fica visível no histórico e na lista de processos. Use o `mysql_config_editor`, que guarda as credenciais de forma ofuscada:

```bash
mysql_config_editor set --login-path=backup --host=localhost --user=backup --password
mysqldump --login-path=backup --single-transaction --databases loja > loja.sql
```

## Backup para recuperação em um ponto no tempo

Para voltar o banco a um momento específico, combine o backup completo com os binary logs. Para registrar a posição do binlog no arquivo, use `--source-data=2` (MySQL 8.0.26 ou mais novo) ou `--master-data=2` (versões anteriores).

## Recomendações

- **Teste o restore.** Um backup que nunca foi restaurado é uma esperança, não uma garantia. Restaure em outro servidor com regularidade.
- Guarde cópias fora do servidor do banco.
- Crie um usuário próprio para o backup, com as permissões mínimas necessárias.
- Para bancos grandes, o `mysqldump` fica lento. Considere backups físicos, como o Percona XtraBackup ou o MySQL Enterprise Backup.
- Monitore o resultado: um backup que falhou em silêncio é o pior cenário.
