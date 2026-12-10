---
title: Importar e exportar
fullTitle: Importar e exportar dumps SQL
author: Fabio Di Stasio
description: "Faça backup, copie e mova bancos de dados com o Antares SQL: exporte esquemas e tabelas para dumps SQL e importe scripts SQL no MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL e SQL Server."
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
| SQLite, Firebird SQL, SQL Server | A partir do Antares 0.7.36 | A partir do Antares 0.7.36 |

O Antares 0.7.36 também importa os dumps feitos pelo `mysqldump`, `mariadb-dump`, `pg_dump` (formato texto) e pgAdmin. Ele está em beta no momento: veja [Instalação](/pt/docs/installation/#estável-beta-e-nightly).

Alguns rótulos das janelas de exportação e importação ainda não estão traduzidos no app: estes guias os citam como você os vê.

## Guias

- [Exportar um esquema ou uma tabela](/pt/docs/import-export/export/): escolha tabelas, estrutura e dados, formato do arquivo.
- [Importar um script SQL](/pt/docs/import-export/import/): execute um dump num esquema, o que acontece quando há erros.

## Outros tipos de exportação

- **Resultados de consultas**: o botão **Exportar** acima dos resultados de uma aba de consulta os salva como JSON, CSV, array PHP ou instruções SQL `INSERT`.
- **Conexões salvas**: **Opções → Data** exporta as suas conexões, não os bancos, para um arquivo criptografado com senha.

A exportação e a importação rodam em segundo plano, num processo separado: enquanto isso, você pode continuar trabalhando no Antares.
