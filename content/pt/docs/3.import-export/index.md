---
title: Importar e exportar
fullTitle: Importar e exportar dumps SQL
author: Fabio Di Stasio
description: "Faça backup, copie e mova bancos de dados com o Antares SQL: exporte esquemas e tabelas para dumps SQL e importe scripts SQL no MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server e DuckDB."
head:
   title: Importar e exportar dumps SQL | Antares SQL
---

O Antares pode salvar um esquema, ou algumas tabelas dele, num **dump SQL**: um arquivo de texto com as instruções que recriam a estrutura e inserem os dados. Ele também pode executar um script SQL num esquema, por exemplo um dump feito pelo Antares ou pelo `mysqldump` e `pg_dump`.

Use para:

- fazer backup de um banco antes de uma alteração arriscada;
- copiar um banco da produção para o seu computador, ou o contrário;
- compartilhar um banco de exemplo com a sua equipe.

| Engine | Exportar | Importar |
|---|---|---|
| MySQL e MariaDB | Sim | Sim |
| PostgreSQL | Sim | Sim |
| SQLite, Firebird SQL, SQL Server | Sim | Sim |
| DuckDB | Próxima versão | Próxima versão |

O Antares também importa os dumps feitos pelo `mysqldump`, `mariadb-dump`, `pg_dump` (formato texto) e pgAdmin.

Alguns rótulos das janelas de exportação e importação ainda não estão traduzidos no app: estes guias os citam como você os vê.

## Guias

- [Exportar um esquema ou uma tabela](/pt/docs/import-export/export/): escolha tabelas, estrutura e dados, formato do arquivo.
- [Importar um script SQL](/pt/docs/import-export/import/): execute um dump num esquema, o que acontece quando há erros.
- [Importar arquivos CSV, JSON e Parquet](/pt/docs/import-export/files/): adicione a uma tabela as linhas de um arquivo de dados, ou crie uma tabela a partir dele (próxima versão).
- [Copiar um esquema para outra conexão](/pt/docs/import-export/copy/): sem arquivo, também para uma engine diferente (próxima versão).

## Outros tipos de exportação

- **Resultados de consultas**: o botão **Exportar** acima dos resultados de uma aba de consulta os salva como JSON, CSV, array PHP ou instruções SQL `INSERT`. A partir da próxima versão, quando a grade não tem todas as linhas da tabela ou da consulta, uma janela pergunta se você quer exportar só as linhas mostradas ou todas. Também a partir da próxima versão, a exportação em `INSERT` pode deixar de fora as colunas de autoincremento.
- **Conexões salvas**: **Opções → Data** exporta as suas conexões, não os bancos, para um arquivo criptografado com senha. A partir da próxima versão, pode incluir também notas, consultas salvas, abas abertas, configurações e tema.

A exportação e a importação rodam em segundo plano, num processo separado: enquanto isso, você pode continuar trabalhando no Antares. A partir da próxima versão, o ícone **Tasks** na barra à esquerda lista as que estão rodando e as concluídas, com o progresso.
