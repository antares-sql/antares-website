---
title: Inserir linhas
fullTitle: Inserir linhas em uma tabela
author: Fabio Di Stasio
description: "Insira uma linha ou até 1.000 de uma vez com o Antares SQL: escolha para cada coluna o padrão do banco de dados, NULL, um valor ou dados fictícios gerados, duplique uma linha, veja a prévia antes de inserir."
head:
   title: Inserir linhas em uma tabela | Antares SQL
---

O Antares insere linhas em uma tabela a partir de uma única janela: uma linha digitada à mão, a cópia de uma linha existente ou até 1.000 linhas de **dados fictícios** para preencher um banco de dados de teste. Você decide, coluna por coluna, de onde vem cada valor.

## Abrir a janela

- Abra uma tabela e clique em **Inserir linhas** na barra acima dos dados.
- Ou clique com o botão direito em uma linha e escolha **Duplicado**: a janela abre com os valores dessa linha, prontos para alterar e inserir.

![A janela para inserir linhas em uma tabela](/images/docs/insert-rows.webp){width="1920" height="1200"}

## A origem de cada coluna

Cada coluna da tabela é uma linha da janela, com seu tipo, os selos **PK**, **AI** (auto increment) e **FK**, e uma origem (**Origin**):

| Origin | O que é inserido |
|---|---|
| **Default** | Nada: a coluna fica fora do `INSERT` e o banco de dados aplica seu valor padrão. O padrão aparece em cinza, por exemplo `auto_increment`, `CURRENT_TIMESTAMP` ou `NULL`. |
| **NULL** | `NULL`. Oferecido só para colunas que aceitam NULL. |
| **Value** | O valor que você digita. Datas e horas têm uma máscara, chaves estrangeiras e enums uma lista dos seus valores, colunas binárias um botão **Navegar** para carregar um arquivo. |
| **Generate** | Um valor fictício, novo para cada linha. Veja [Dados fictícios](/pt/docs/insert-rows/fake-data/). |

O Antares escolhe a origem inicial por você: **Default** para as colunas que o banco de dados preenche sozinho (auto increment, colunas geradas, timestamps `ON UPDATE`) ou que têm um valor padrão, **Value** para as demais. Colunas geradas só podem ser deixadas para o banco de dados.

As colunas marcadas com um **\*** vermelho são **obrigatórias**: não têm valor padrão e não aceitam `NULL`. Enquanto uma delas estiver em **Default**, ou uma coluna estiver em **Generate** sem gerador, a janela diz qual e **Insert** continua desativado.

## Inserir

Defina quantas linhas em **Rows** (de 1 a 1.000) e clique em **Insert N rows**. Todas as linhas são gravadas com um único `INSERT`: se o banco de dados recusar uma delas, por exemplo por uma chave duplicada, nada é inserido e o erro diz por quê.

Quando você duplica uma linha, a cópia mantém todos os valores, exceto as colunas que o banco de dados preenche sozinho, que voltam para **Default**: altere a chave primária, ou qualquer coluna única, antes de inserir.

## Guias

- [Dados fictícios](/pt/docs/insert-rows/fake-data/): geradores, **Fill with fake data**, idioma dos dados, prévia, chaves estrangeiras.

## Bom saber

- **Todos os motores.** A janela funciona do mesmo jeito no MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server e DuckDB.
- **Os triggers são executados.** Um trigger pode mudar o que você inseriu: no banco de exemplo Sakila, `customer.create_date` sempre recebe a hora atual.
- **Teclado.** <kbd>Tab</kbd> percorre origens e valores, as setas escolhem uma opção, digitar em uma lista de geradores a filtra, <kbd>Esc</kbd> fecha primeiro uma lista aberta e depois a janela.
