---
title: "MongoDB: comandos básicos no mongosh"
date: 2026-12-09
tech: MongoDB
topic: Administração
summary: "Inserir, consultar, atualizar e remover documentos no mongosh, com filtros, projeção, ordenação e recomendações para não errar em produção."
---

O `mongosh` é o shell oficial do MongoDB. Este post mostra o ciclo básico de trabalho com documentos: inserir, consultar, atualizar e remover.

## Conectando e navegando

```javascript
mongosh "mongodb://localhost:27017"

show dbs
use loja
db
show collections
```

O banco e a coleção só passam a existir quando o primeiro documento é gravado. Por isso o `use loja` não cria nada por si só.

## Inserindo documentos

```javascript
db.clientes.insertOne({ nome: "Ana", cidade: "Campinas", ativo: true })

db.clientes.insertMany([
  { nome: "Bruno", cidade: "Jaguariúna", ativo: true },
  { nome: "Carla", cidade: "Campinas", ativo: false }
])
```

## Consultando

```javascript
db.clientes.find()
db.clientes.find({ cidade: "Campinas" })

// Projeção: só o campo nome, sem o _id
db.clientes.find({ cidade: "Campinas" }, { nome: 1, _id: 0 })

// Ordenar e limitar
db.clientes.find().sort({ nome: 1 }).limit(10)

// Contar
db.clientes.countDocuments({ ativo: true })
```

Operadores de comparação são usados com `$`:

```javascript
db.pedidos.find({ valor: { $gt: 100 } })
db.clientes.find({ cidade: { $in: ["Campinas", "Jaguariúna"] } })
```

## Atualizando

```javascript
db.clientes.updateOne({ nome: "Ana" }, { $set: { ativo: false } })
db.clientes.updateMany({ cidade: "Campinas" }, { $set: { regiao: "Sudeste" } })
```

Sem o operador `$set`, a atualização substituiria o documento inteiro. Use sempre um operador de atualização.

## Removendo

```javascript
db.clientes.deleteOne({ nome: "Carla" })
db.clientes.deleteMany({ ativo: false })
db.clientes.drop()
```

## Recomendações

- Antes de um `updateMany` ou `deleteMany`, rode o mesmo filtro com `find()` ou `countDocuments()` para ver o que será afetado.
- Nunca execute `deleteMany({})` em produção sem ter certeza: um filtro vazio atinge todos os documentos.
- Em coleções grandes, evite `find()` sem filtro e sem `limit`.
- Crie índices para os campos usados nos filtros. Sem eles, o MongoDB lê a coleção inteira.
- Use `explain("executionStats")` para ver como a consulta foi executada:

```javascript
db.clientes.find({ cidade: "Campinas" }).explain("executionStats")
```

- Para garantir que os documentos tenham o formato esperado, considere a validação de esquema (`validator`) ao criar a coleção.
- Veja também o post sobre [backup e restore no MongoDB](#post-mongodb-backup-e-restore-com-mongodump).
