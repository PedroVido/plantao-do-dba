---
title: Replicação MySQL com atraso: onde olhar primeiro
date: 2026-10-29
tech: MySQL
topic: Replicação
summary: Atraso de I/O e atraso de aplicação têm causas diferentes. Um roteiro curto para separar os dois e agir.
draft: true
---

Réplica atrasada é um sintoma com pelo menos duas causas distintas: a réplica não está recebendo o binlog a tempo, ou está recebendo e não consegue aplicar na mesma velocidade.

## O primeiro comando

```sql
SHOW REPLICA STATUS\G
```

Nas versões anteriores à 8.0.22 o comando é `SHOW SLAVE STATUS`. Olhe estes campos:

- `Replica_IO_Running` e `Replica_SQL_Running`: as duas threads precisam estar em `Yes`.
- `Seconds_Behind_Source`: o atraso estimado.
- `Last_SQL_Error`: se a thread parou, a causa está aqui.

## Causas mais comuns de atraso na aplicação

- **Transação gigante.** Um DELETE de milhões de linhas leva na réplica o mesmo tempo que levou na origem, e só começa a ser aplicado quando termina de chegar.
- **Tabela sem chave primária** com `binlog_format = ROW`. Cada linha alterada pode virar uma varredura completa na réplica.
- **Aplicação em uma única thread.**

## Aplicação paralela

```sql
STOP REPLICA SQL_THREAD;
SET GLOBAL replica_parallel_workers = 4;
SET GLOBAL replica_parallel_type = 'LOGICAL_CLOCK';
START REPLICA SQL_THREAD;
```

Para cargas em lote, quebre as operações em pedaços de alguns milhares de linhas por transação. É mais gentil com a réplica e mais fácil de interromper.

> `Seconds_Behind_Source` pode enganar, principalmente quando a thread de I/O está parada. Para uma medida confiável, use uma tabela de heartbeat, como a do `pt-heartbeat`.
