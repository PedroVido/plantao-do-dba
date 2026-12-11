---
title: "MySQL: índices e EXPLAIN para começar a investigar consultas lentas"
date: 2026-12-09
tech: MySQL
topic: SQL e modelagem, Performance
summary: "Como criar índices, ler o EXPLAIN, ativar o slow query log e evitar os erros mais comuns que impedem o MySQL de usar um índice."
---

Quando uma consulta está lenta, o primeiro passo é ver como o MySQL a executa. Este post mostra o caminho básico: ler o plano, criar o índice certo e encontrar as consultas problemáticas.

## Criando e consultando índices

```sql
CREATE INDEX idx_pedidos_cliente ON pedidos (cliente_id, criado_em);
SHOW INDEX FROM pedidos;
```

Em um índice com várias colunas, a ordem importa: o MySQL só aproveita o índice a partir da coluna mais à esquerda. O índice acima ajuda consultas por `cliente_id`, e por `cliente_id` com `criado_em`, mas não consultas só por `criado_em`.

## Lendo o EXPLAIN

```sql
EXPLAIN
SELECT * FROM pedidos
WHERE cliente_id = 42
ORDER BY criado_em DESC
LIMIT 10;
```

As colunas que mais importam:

- `type`: como a tabela é lida. `ALL` indica leitura da tabela inteira. Prefira `ref`, `range` ou `const`.
- `key`: o índice escolhido. Se estiver `NULL`, nenhum índice foi usado.
- `rows`: estimativa de linhas lidas. Compare com o número de linhas retornadas.
- `Extra`: avisos como `Using filesort` e `Using temporary`, que indicam trabalho extra.

No MySQL 8.0.18 ou mais novo, o `EXPLAIN ANALYZE` executa a consulta e mostra o tempo e as linhas reais de cada etapa, o que ajuda a comparar com a estimativa:

```sql
EXPLAIN ANALYZE
SELECT * FROM pedidos WHERE cliente_id = 42;
```

## O que impede o uso de um índice

```sql
-- Evite: a função na coluna impede o uso do índice
SELECT * FROM pedidos WHERE DATE(criado_em) = '2026-12-09';

-- Prefira: um intervalo na coluna
SELECT * FROM pedidos
WHERE criado_em >= '2026-12-09' AND criado_em < '2026-12-10';
```

- `LIKE '%texto'` (curinga no início) não usa índice comum. `LIKE 'texto%'` usa.
- Comparar colunas de tipos diferentes, como texto com número, pode causar conversão implícita e ignorar o índice.

## Encontrando as consultas lentas

```sql
SET GLOBAL slow_query_log = 'ON';
SET GLOBAL long_query_time = 1;
SHOW VARIABLES LIKE 'slow_query_log_file';
```

O `mysqldumpslow` resume o arquivo e mostra as consultas que mais consumiram tempo:

```bash
mysqldumpslow -s t -t 10 /var/lib/mysql/servidor-slow.log
```

## Testando a remoção de um índice

No MySQL 8.0, você pode tornar um índice invisível antes de apagá-lo. Se algo piorar, é só torná-lo visível de novo:

```sql
ALTER TABLE pedidos ALTER INDEX idx_pedidos_cliente INVISIBLE;
ALTER TABLE pedidos ALTER INDEX idx_pedidos_cliente VISIBLE;
```

## Recomendações

- Meça antes e depois de criar um índice. Nem todo índice ajuda.
- Cada índice acelera leituras, mas deixa as escritas mais lentas e ocupa espaço. Não crie índices em todas as colunas.
- Em ambientes de produção, crie índices em horários de pouco movimento.
- Leia também o post sobre [comandos básicos de administração no MySQL](#post-mysql-comandos-basicos-de-administracao).
