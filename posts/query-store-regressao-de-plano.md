---
title: Query Store para achar regressão de plano no SQL Server
date: 2026-10-15
tech: SQL Server
topic: Performance
summary: Uma consulta que ficou lenta do dia para a noite quase sempre trocou de plano. O Query Store guarda o histórico que prova isso.
draft: true
---

Quando uma consulta fica lenta sem que ninguém tenha mexido no código, a suspeita número um é troca de plano. O Query Store guarda os planos e as métricas de cada execução, então dá para comparar antes e depois.

## Ligando

```sql
ALTER DATABASE MeuBanco SET QUERY_STORE = ON;
```

No SQL Server 2022 ele já vem ligado em bancos novos. Em bancos restaurados de versões antigas, confirme.

## Consultas mais lentas

```sql
SELECT TOP 10
       q.query_id,
       p.plan_id,
       rs.avg_duration / 1000.0 AS avg_ms,
       rs.count_executions
FROM   sys.query_store_query         AS q
JOIN   sys.query_store_plan          AS p  ON p.query_id = q.query_id
JOIN   sys.query_store_runtime_stats AS rs ON rs.plan_id = p.plan_id
ORDER  BY rs.avg_duration DESC;
```

`avg_duration` vem em microssegundos, por isso a divisão por 1000. Uma regressão aparece quando o mesmo `query_id` tem mais de um `plan_id` e o plano mais novo é bem mais lento. No SSMS, o relatório **Regressed Queries** faz essa comparação visualmente.

## Forçando o plano bom

```sql
EXEC sp_query_store_force_plan   @query_id = 42, @plan_id = 7;
-- para desfazer:
EXEC sp_query_store_unforce_plan @query_id = 42, @plan_id = 7;
```

> Forçar plano é um paliativo. Investigue a causa, que costuma ser parameter sniffing ou estatísticas desatualizadas, e remova a força quando ela for corrigida.
