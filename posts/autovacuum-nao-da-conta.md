---
title: Seu autovacuum não está dando conta da tabela
date: 2026-11-18
tech: PostgreSQL
topic: Performance
summary: Tuplas mortas acumulando, tabela inchada e consultas lendo mais página do que deveriam. Como medir e ajustar por tabela.
draft: true
---

Quando uma tabela do PostgreSQL recebe muito UPDATE e DELETE, as versões antigas das linhas ficam como tuplas mortas até o vacuum passar. Se ele passa tarde, a tabela incha, os índices crescem e cada consulta lê mais páginas do que precisaria.

## Primeiro, meça

Veja quais tabelas acumulam tuplas mortas e quando o autovacuum rodou pela última vez.

```sql
SELECT relname,
       n_live_tup,
       n_dead_tup,
       round(100.0 * n_dead_tup / nullif(n_live_tup + n_dead_tup, 0), 1) AS pct_mortas,
       last_autovacuum
FROM   pg_stat_user_tables
ORDER  BY n_dead_tup DESC
LIMIT  10;
```

## Por que o padrão atrasa

O autovacuum dispara quando as tuplas mortas passam de `autovacuum_vacuum_threshold` (50) somado a `autovacuum_vacuum_scale_factor` (0,2) vezes o número de linhas. Em uma tabela de 100 milhões de linhas, isso significa esperar cerca de 20 milhões de tuplas mortas antes de agir.

## Ajuste por tabela

```sql
ALTER TABLE pedidos SET (
  autovacuum_vacuum_scale_factor = 0.02,
  autovacuum_vacuum_threshold    = 1000
);
```

Ajustar na tabela evita mudar o comportamento global do servidor. Acompanhe `pg_stat_user_tables` por alguns dias antes de baixar mais.

> **Antes de culpar o parâmetro:** uma transação aberta há horas impede o vacuum de remover tuplas que ela ainda poderia enxergar. Confira `pg_stat_activity` e procure sessões `idle in transaction` antigas.
