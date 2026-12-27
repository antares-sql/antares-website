---
title: Gráficos
fullTitle: Gráficos dos resultados de consultas
author: Fabio Di Stasio
description: "Transforme os resultados de uma consulta em um gráfico de linhas, barras, dispersão ou pizza, ou em um único número grande, com o Antares SQL. Sem exportar e sem planilha: o gráfico desenha as linhas já carregadas."
head:
   title: Gráficos dos resultados de consultas | Antares SQL
---

O Antares pode desenhar os resultados de uma consulta como **gráfico**: linhas, barras, dispersão, pizza ou um único número grande. O gráfico é uma segunda visão das linhas que você já tem, ao lado da grade: alternar entre as duas nunca executa a consulta de novo, e nada sai do seu computador.

Use os gráficos para:

- ver uma tendência ao longo do tempo, como pedidos por dia ou cadastros por mês;
- comparar categorias, como receita por país ou chamados por status;
- conferir de relance um número que você consulta todos os dias.

## Seu primeiro gráfico

1. Abra uma aba de consulta e escreva uma consulta que retorne um rótulo e um número, por exemplo:

   ```sql
   SELECT category, COUNT(*) AS products
   FROM products
   GROUP BY category
   ORDER BY products DESC;
   ```

2. Execute-a e clique em **Chart** acima dos resultados, ao lado de **Grid**.
3. O Antares propõe um gráfico a partir das colunas, aqui uma barra por categoria. Mude o tipo, as colunas ou as opções na barra acima do gráfico.

**Grid** traz a tabela de volta. A aba lembra a visão em que você estava.

![Os resultados de uma consulta como gráfico de barras](/images/docs/chart-bar.webp){width="1920" height="1200"}

## Guias

- [Criar um gráfico](/pt/docs/charts/create/): tipos de gráfico, eixos, séries a partir de uma coluna, barras empilhadas e horizontais, zoom.
- [Salvar e compartilhar um gráfico](/pt/docs/charts/save-share/): abas, notas e arquivos `.sql` guardam o gráfico; copie-o ou salve-o como imagem.

## Bom saber

- **As agregações ficam no SQL.** O gráfico desenha as linhas como a consulta as retorna: use `GROUP BY`, `SUM()`, `COUNT()` e `ORDER BY` para moldá-las.
- **As primeiras 1.000 linhas.** Um gráfico usa no máximo as primeiras 1.000 linhas do resultado; a barra acima do gráfico avisa quando há mais.
- **Todos os bancos.** Os gráficos funcionam igual em MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server e DuckDB.
- **Os agentes de IA** podem definir um gráfico numa aba de consulta por você, sem nunca ver os valores: veja [Salvar e compartilhar](/pt/docs/charts/save-share/#agentes-de-ia).
