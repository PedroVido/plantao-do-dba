---
title: "MySQL: criando usuários e controlando permissões"
date: 2026-12-09
tech: MySQL
topic: Administração
summary: "Como criar usuários, conceder e revogar permissões, usar roles no MySQL 8 e seguir o princípio do menor privilégio."
---

Cada aplicação e cada pessoa que acessa o banco deve ter o seu próprio usuário, com apenas as permissões de que precisa. Este post mostra o básico para fazer isso no MySQL.

## Criando um usuário

```sql
CREATE USER 'app_loja'@'10.0.%' IDENTIFIED BY 'troque_esta_senha';
```

O usuário no MySQL é formado por nome **e** origem (`'usuario'@'host'`). Usuários com o mesmo nome e hosts diferentes são contas distintas.

## Concedendo permissões

```sql
GRANT SELECT, INSERT, UPDATE, DELETE ON loja.* TO 'app_loja'@'10.0.%';
SHOW GRANTS FOR 'app_loja'@'10.0.%';
```

No MySQL 8.0, o `GRANT` não cria mais o usuário: crie-o primeiro com `CREATE USER`. Não é necessário rodar `FLUSH PRIVILEGES` depois de `GRANT` e `REVOKE`.

## Revogando e alterando

```sql
REVOKE DELETE ON loja.* FROM 'app_loja'@'10.0.%';
ALTER USER 'app_loja'@'10.0.%' IDENTIFIED BY 'outra_senha_forte';
DROP USER 'app_loja'@'10.0.%';
```

## Listando usuários

```sql
SELECT user, host FROM mysql.user ORDER BY user, host;
```

## Roles (MySQL 8.0 ou mais novo)

Roles agrupam permissões e evitam repetir `GRANT` para cada pessoa:

```sql
CREATE ROLE 'leitura';
GRANT SELECT ON loja.* TO 'leitura';

CREATE USER 'ana'@'%' IDENTIFIED BY 'troque_esta_senha';
GRANT 'leitura' TO 'ana'@'%';
SET DEFAULT ROLE 'leitura' TO 'ana'@'%';
```

## Recomendações

- Siga o princípio do menor privilégio: conceda só o que a aplicação usa.
- Evite `GRANT ALL PRIVILEGES` e `WITH GRANT OPTION`, exceto para contas administrativas.
- Evite o host `'%'`. Restrinja ao IP ou à faixa de rede da aplicação.
- Não coloque senhas em scripts versionados. Use cofres de segredo ou variáveis de ambiente.
- Revise periodicamente os usuários e remova as contas que não são mais usadas.
