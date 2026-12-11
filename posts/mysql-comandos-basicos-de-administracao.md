---
title: "MySQL: comandos básicos de administração para o dia a dia"
date: 2026-12-09
tech: MySQL
topic: Administração, SQL e modelagem
summary: "Os comandos que todo DBA MySQL usa o tempo todo: conectar, listar bancos e tabelas, ver sessões em execução, consultar variáveis e medir o tamanho dos bancos."
---

Este post reúne os comandos de administração do MySQL que aparecem no dia a dia. Servem como consulta rápida para quem está começando e como lembrete para quem já trabalha com o banco.

## Conectando

```bash
mysql -u root -p
mysql -u usuario -p -h 127.0.0.1 -P 3306 nome_do_banco
```

Depois de conectar, confirme onde você está e quem você é:

```sql
SELECT VERSION();
SELECT CURRENT_USER();
STATUS;
```

## Bancos e tabelas

```sql
SHOW DATABASES;
CREATE DATABASE loja CHARACTER SET utf8mb4;
USE loja;

CREATE TABLE clientes (
  id     INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nome   VARCHAR(100) NOT NULL,
  cidade VARCHAR(60),
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

SHOW TABLES;
DESCRIBE clientes;
SHOW CREATE TABLE clientes\G
```

O `SHOW CREATE TABLE` é o jeito mais confiável de ver a definição completa de uma tabela, com índices, engine e charset.

## Sessões em execução

```sql
SHOW FULL PROCESSLIST;
```

Quando uma consulta está travando o banco, você pode interromper só a consulta, mantendo a conexão:

```sql
KILL QUERY 12345;
```

O `KILL 12345` derruba a conexão inteira. Use-o apenas quando o `KILL QUERY` não resolver.

## Variáveis e status

```sql
SHOW VARIABLES LIKE 'max_connections';
SHOW GLOBAL STATUS LIKE 'Threads_connected';
SHOW VARIABLES LIKE 'innodb_buffer_pool_size';
```

## Tamanho dos bancos

```sql
SELECT table_schema AS banco,
       ROUND(SUM(data_length + index_length) / 1024 / 1024, 2) AS tamanho_mb
FROM   information_schema.tables
GROUP  BY table_schema
ORDER  BY tamanho_mb DESC;
```

## Recomendações

- Não use o usuário `root` nas aplicações. Crie um usuário com as permissões mínimas (veja o post sobre [usuários e permissões no MySQL](#post-mysql-usuarios-e-permissoes)).
- Use `utf8mb4` como conjunto de caracteres, para suportar acentos e emojis sem surpresas.
- Antes de qualquer `UPDATE` ou `DELETE` em produção, rode o mesmo filtro em um `SELECT` para ver o que será afetado.
- Mantenha um backup testado antes de mudanças estruturais. Veja o post sobre [backup com mysqldump](#post-mysql-backup-e-restore-com-mysqldump).
