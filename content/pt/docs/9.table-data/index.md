---
title: Dados das tabelas
fullTitle: Ver e editar os dados das tabelas
author: Fabio Di Stasio
description: "Edite os dados de uma tabela com o Antares SQL e revise as mudanças e o SQL antes de salvar. Tabelas favoritas, busca com expressões regulares, contagem exata de linhas, colunas copiadas como lista SQL."
head:
   title: Ver e editar os dados das tabelas | Antares SQL
---

Dê um duplo clique em uma tabela no explorador para abrir os dados. Este guia mostra como alterá-los com segurança e como chegar mais rápido às linhas que você procura.

Alguns rótulos ainda não estão traduzidos no app: este guia os cita como você os vê.

## Revisar as mudanças antes de salvar

Dê um duplo clique em uma célula para editá-la. O novo valor **ainda não está salvo**: a célula fica destacada e uma barra abaixo da grade conta as mudanças.

![Duas células alteradas, com a barra para revisá-las e salvá-las](/images/docs/table-changes.webp){width="1920" height="1200"}

- **Pré-visualização do SQL** mostra as instruções que serão executadas.
- **Salvar** grava todas as mudanças em uma única transação: se uma for recusada, nenhuma é salva.
- **Descartar** descarta todas. Para desfazer uma única célula, clique nela com o botão direito e escolha **Restore original value**.

As linhas de views não podem ser editadas.

Prefere que cada célula seja salva assim que você sai dela? Desative **Confirm data changes** em **Opções → Geral**.

## Contar as linhas

O número de linhas é exato até 100.000. Acima disso a contagem poderia demorar, então o Antares mostra uma estimativa com **≈**, ou **> 100.000**: clique no número (**Count all the rows**) para ter o exato. A contagem segue os filtros.

## Da tabela para uma consulta

**Open as query** abre uma aba de consulta com o `SELECT` das linhas que você vê, com filtros, ordem e colunas visíveis. Útil para começar por um filtro e continuar com um `JOIN`.

## Copiar uma coluna

Clique com o botão direito no cabeçalho de uma coluna e escolha **Copy column**:

- **SQL list**: `1, 2, 3` ou `'a', 'b'`, pronta para um `IN (…)`;
- **One per line**: para um texto ou uma planilha.

Para copiar só alguns valores, selecione as linhas deles e use **Copiar** no menu das células.

## Encontrar tabelas mais rápido

- **Favoritos**: clique com o botão direito em uma tabela ou view e escolha **Add to favorites**. Ela fica no topo do explorador, mesmo com o esquema fechado.
- **Expressões regulares**: o botão **.\*** no campo de busca do explorador. `^order` encontra as tabelas que começam com "order", `_log$` as que terminam com "_log".

## Veja também

- [Inserir linhas](/pt/docs/insert-rows/), também com dados fictícios.
- [Importar arquivos CSV, JSON e Parquet](/pt/docs/import-export/files/) para uma tabela.
