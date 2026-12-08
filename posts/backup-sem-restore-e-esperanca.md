---
title: Backup que nunca foi restaurado é só esperança
date: 2026-10-02
tech: Geral
topic: Backup
summary: Um roteiro de teste de restauração que mede o tempo real de recuperação e pega problema antes do incidente.
draft: true
---

O arquivo de backup existir não prova que o banco volta. Só o restore prova, e é nele que você descobre quanto tempo a recuperação leva de verdade.

## Roteiro mínimo de teste

1. Restaure em um servidor separado, nunca por cima do ambiente atual.
2. Cronometre. Esse número é o seu RTO real, e raramente é o que está no documento.
3. Valide os dados: contagem de linhas nas tabelas principais e uma consulta de negócio conhecida.
4. Suba a aplicação contra o restaurado e rode um teste simples de ponta a ponta.
5. Registre o resultado e a data. Repita em uma periodicidade fixa.

## Verificações que ajudam, mas não substituem

```text
# PostgreSQL (13+): confere o backup feito com pg_basebackup
pg_verifybackup /backups/base

-- Oracle RMAN: lê os arquivos e valida, sem restaurar
RESTORE DATABASE VALIDATE;
```

Essas verificações pegam corrupção e arquivo faltando, mas não dizem quanto tempo a recuperação leva nem se a aplicação funciona com o resultado.

> Inclua o ponto no tempo no teste: restaure até um horário específico e confira que os dados daquele momento estão lá. É esse o cenário do incidente real.
