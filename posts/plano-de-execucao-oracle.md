---
title: Lendo um plano de execução Oracle sem se perder
date: 2026-11-10
tech: Oracle
topic: Performance
summary: O plano estimado mostra o que o otimizador espera. O plano com estatísticas reais mostra o que aconteceu. Compare os dois.
draft: true
---

`EXPLAIN PLAN` mostra o que o otimizador acredita que vai acontecer. Para saber o que aconteceu de fato, execute a consulta com estatísticas de linha e leia o plano do cursor.

## Coletando o plano real

```sql
SELECT /*+ gather_plan_statistics */
       c.nome, SUM(p.valor)
FROM   clientes c
JOIN   pedidos  p ON p.cliente_id = c.id
WHERE  p.status = 'PAGO'
GROUP  BY c.nome;

SELECT *
FROM   TABLE(DBMS_XPLAN.DISPLAY_CURSOR(NULL, NULL, 'ALLSTATS LAST'));
```

## O que comparar

- **E-Rows** é a estimativa do otimizador e **A-Rows** é o que saiu de verdade. Uma diferença de ordens de grandeza aponta estatísticas ruins.
- **Starts** multiplicado por A-Rows mostra o custo real em nested loops: o filho foi executado quantas vezes?
- **Buffers** mostra onde a leitura está concentrada.

## Quando a estimativa erra

Comece pelas estatísticas: `DBMS_STATS.GATHER_TABLE_STATS` e histogramas nas colunas com distribuição desigual. Se duas colunas são correlacionadas (cidade e estado, por exemplo), estatísticas estendidas ajudam o otimizador a parar de multiplicar seletividades como se fossem independentes.

> Não fixe o plano com hint antes de entender por que a estimativa errou. O hint esconde o sintoma e o problema volta quando os dados crescem.
