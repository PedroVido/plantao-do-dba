---
title: Índices compostos no MongoDB e a regra ESR
date: 2026-09-20
tech: MongoDB
topic: Performance
summary: Igualdade, ordenação e intervalo, nessa ordem. Como montar o índice que atende filtro e sort sem ordenar em memória.
draft: true
---

Em um índice composto no MongoDB, a ordem dos campos define quais consultas ele atende bem. A regra ESR resume: primeiro os campos de **E**quality (igualdade), depois os de **S**ort (ordenação) e por último os de **R**ange (intervalo).

## Exemplo

Pedidos pagos acima de um valor, do mais recente para o mais antigo:

```javascript
db.pedidos.find({ status: "pago", valor: { $gte: 100 } })
          .sort({ criadoEm: -1 })

db.pedidos.createIndex({ status: 1, criadoEm: -1, valor: 1 })
```

`status` é igualdade, `criadoEm` é ordenação e `valor` é intervalo. Com essa ordem, o MongoDB percorre o índice já na sequência pedida e não precisa ordenar em memória.

## Confirmando

```javascript
db.pedidos.find({ status: "pago", valor: { $gte: 100 } })
          .sort({ criadoEm: -1 })
          .explain("executionStats")
```

- Compare `totalDocsExamined` com `nReturned`. Quanto mais próximos, mais seletivo é o índice.
- No `winningPlan`, a presença de um estágio `SORT` indica ordenação em memória.

> Se colocar o intervalo antes da ordenação, o índice ainda filtra, mas deixa de entregar os documentos na ordem pedida e o sort volta para a memória.
