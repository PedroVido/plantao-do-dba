---
title: "MongoDB: backup e restore com mongodump e mongorestore"
date: 2026-12-09
tech: MongoDB
topic: Backup
summary: "Como fazer backup lógico de um banco ou coleção com mongodump, restaurar com mongorestore, usar o oplog em replica sets e por que testar o restore."
---

O `mongodump` e o `mongorestore` fazem backup e restore lógicos do MongoDB. Os dados são exportados em formato BSON e podem ser restaurados em outro servidor. É uma boa opção para bancos pequenos e médios, e para mover dados entre ambientes.

## Backup

```bash
# Um banco, em uma pasta
mongodump --uri="mongodb://usuario@localhost:27017/?authSource=admin" \
  --db=loja --out=/backup/dump_$(date +%F)

# Um banco, em um único arquivo compactado
mongodump --uri="mongodb://usuario@localhost:27017/?authSource=admin" \
  --db=loja --archive=/backup/loja_$(date +%F).gz --gzip
```

Quando o usuário é informado na URI sem a senha, o `mongodump` pede a senha ao executar. Isso evita deixar a senha no histórico do terminal e na lista de processos.

Para exportar uma única coleção, acrescente `--collection=clientes` junto com `--db`.

## Restore

```bash
# A partir de uma pasta
mongorestore --uri="mongodb://usuario@localhost:27017/?authSource=admin" \
  --db=loja /backup/dump_2026-12-09/loja

# A partir de um arquivo compactado
mongorestore --uri="mongodb://usuario@localhost:27017/?authSource=admin" \
  --gzip --archive=/backup/loja_2026-12-09.gz

# Restaurar só uma coleção
mongorestore --uri="mongodb://usuario@localhost:27017/?authSource=admin" \
  --gzip --archive=/backup/loja_2026-12-09.gz --nsInclude="loja.clientes"
```

A opção `--drop` apaga cada coleção antes de restaurá-la. Use com cuidado, porque ela remove os dados atuais.

## Backup consistente em replica set

Em um replica set, o backup de uma instância inteira pode ser feito junto com o oplog, o que garante um ponto consistente no tempo:

```bash
mongodump --uri="mongodb://usuario@localhost:27017/?authSource=admin" \
  --oplog --out=/backup/dump_completo

mongorestore --oplogReplay /backup/dump_completo
```

A opção `--oplog` só funciona no backup de toda a instância, ou seja, sem `--db` e `--collection`.

## Conferindo o resultado

Depois do restore, valide os dados no `mongosh`:

```javascript
use loja
show collections
db.clientes.countDocuments()
```

## Recomendações

- **Teste o restore** em outro servidor com regularidade. O backup só vale se puder ser restaurado.
- Guarde cópias fora do servidor do banco.
- O backup lógico fica lento e pesado em bancos grandes. Nesses casos, considere snapshots do volume, o backup do MongoDB Atlas ou o Percona Backup for MongoDB.
- Crie um usuário específico para backup, com a role `backup`, e outro para restore, com a role `restore`.
- Automatize e monitore: um backup que falhou em silêncio é o pior cenário.
- Veja também o post sobre [comandos básicos no mongosh](#post-mongodb-comandos-basicos-no-mongosh).
