---
title: Planos de consulta
fullTitle: Planos de consulta
author: Fabio Di Stasio
description: "Veja como o banco executa uma consulta com o Antares SQL: o plano como uma árvore de passos, os mais custosos em destaque, os tempos reais medidos sob demanda, no MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server e DuckDB."
head:
   title: Planos de consulta | Antares SQL
---

Antes de executar uma consulta, o banco decide **como** executá-la: quais tabelas ler primeiro, se usa um índice ou lê a tabela inteira, como juntar as linhas. Essa decisão é o **plano da consulta**. O Antares o mostra como uma árvore de passos, com os mais custosos em destaque, para que uma consulta lenta diga onde está gastando tempo.

Use o plano para:

- entender por que uma consulta está lenta;
- conferir se um índice novo é realmente usado;
- comparar duas formas de escrever a mesma consulta.

## Explicar uma consulta

Numa aba de consulta, coloque o cursor na consulta, ou selecione-a, e:

- pressione <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> (<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> no macOS);
- ou abra a seta ao lado de **Executar** e escolha **Explain query**. O mesmo item está no menu do botão direito do editor e na paleta de comandos.

O Antares explica uma consulta por vez: com várias selecionadas, ele pede que você selecione só uma. A consulta **não é executada**: o banco só a planeja, então explicar um `DELETE` não apaga nada.

O resultado abre na visualização **Plan**, ao lado de **Grid**. Um `EXPLAIN` escrito por você também abre ali, quando o Antares sabe ler o formato: por exemplo `EXPLAIN (FORMAT JSON)` no PostgreSQL ou `EXPLAIN FORMAT=JSON` no MySQL.

![O plano de uma consulta: a etapa mais cara é a leitura completa de uma tabela](/images/docs/query-plan.webp){width="1920" height="1200"}

## Ler o plano

Cada linha da árvore é um passo: o que ele faz (**Seq Scan**, **Index lookup**, **Hash join**…), a tabela ou o índice que usa e quantas linhas espera. Os passos dentro de um passo entregam a ele as suas linhas: leia a árvore dos passos mais internos para cima.

- A barra à direita mostra a parte de cada passo no custo total, ou no tempo total quando os tempos foram medidos.
- Os passos mais custosos, até três, são marcados **#1**, **#2** e **#3**. **Go to the costliest step** seleciona o primeiro.
- Selecione um passo para ver todos os detalhes no painel **Step details**: objeto, índice, linhas estimadas e reais, loops, custo, tempo e o que o banco acrescenta, como o filtro ou a condição do join.

A árvore funciona com o teclado: <kbd>↑</kbd> e <kbd>↓</kbd> passam de um passo a outro, <kbd>←</kbd> e <kbd>→</kbd> (ou <kbd>Enter</kbd>) os fecham e abrem, e os detalhes acompanham o passo selecionado.

O que procurar:

- **Uma varredura completa de uma tabela grande** (**Seq Scan**, **Full table scan**, **Table Scan**) quando a consulta lê só algumas linhas: muitas vezes falta um índice nas colunas filtradas ou juntadas. Veja [Acelerar uma consulta](/pt/docs/query-plans/compare/).
- **Linhas estimadas muito longe das reais**: o banco planejou com estatísticas erradas. Atualizá-las (`ANALYZE` no PostgreSQL, `ANALYZE TABLE` no MySQL) pode mudar o plano.
- **Um passo repetido milhares de vezes** (**Loops**): normalmente um join feito linha por linha.

## Tempos reais

O plano mostrado primeiro é uma **estimativa**: o custo é um número do banco, não um tempo. **Measure real timings** executa a consulta e mostra, para cada passo, as linhas reais e o tempo gasto. **Measure again** repete a medição.

Medir **executa a consulta**. Se ela altera dados (`INSERT`, `UPDATE`, `DELETE`…), o Antares pergunta antes; em conexões somente leitura, ele mede só as consultas que não alteram dados. Para medir uma alteração sem mantê-la, use uma aba com commit manual e faça rollback depois.

## Bancos

| Banco | Plano estimado | Tempos reais |
|---|---|---|
| PostgreSQL | Sim | Sim |
| MySQL | Sim | A partir do MySQL 8.0.18 |
| MariaDB | Sim | Sim |
| SQL Server | Sim | Sim |
| DuckDB | Sim | Sim |
| SQLite | Sim, só os passos | Não |
| Firebird SQL | Sim, só os passos | Não |

O SQLite e o Firebird SQL dão os passos e os índices que usam, sem linhas nem custos.

## Guias

- [Acelerar uma consulta](/pt/docs/query-plans/compare/): compare um plano com o anterior, abra os índices de uma tabela, pergunte ao agente de IA.
