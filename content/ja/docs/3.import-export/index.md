---
title: インポートとエクスポート
fullTitle: SQLダンプのインポートとエクスポート
author: Fabio Di Stasio
description: Antares SQLでデータベースをバックアップ、コピー、移動します。MySQL、MariaDB、PostgreSQL、SQLite、Firebird SQL、SQL Serverで、スキーマやテーブルをSQLダンプへエクスポートし、SQLスクリプトをインポートできます。
head:
   title: SQLダンプのインポートとエクスポート | Antares SQL
---

Antaresは、スキーマまたはその一部のテーブルを**SQLダンプ**として保存できます。SQLダンプは、構造を再作成してデータを挿入する文が書かれたテキストファイルです。また、Antares、`mysqldump`、`pg_dump`で作成したダンプなどのSQLスクリプトを、スキーマに対して実行することもできます。

次のような用途に使えます。

- リスクのある変更の前にデータベースをバックアップする
- 本番環境のデータベースを自分のコンピューターへコピーする、またはその逆
- サンプルデータベースをチームと共有する

| エンジン | エクスポート | インポート |
|---|---|---|
| MySQL、MariaDB | 対応 | 対応 |
| PostgreSQL | 対応 | 対応 |
| SQLite、Firebird SQL、SQL Server | Antares 0.7.36以降 | Antares 0.7.36以降 |

Antares 0.7.36では、`mysqldump`、`mariadb-dump`、`pg_dump`（プレーン形式）、pgAdminで作成したダンプもインポートできます。現在はベータ版です。[インストール](/ja/docs/installation/#安定版ベータ版nightly)を参照してください。

## ガイド

- [スキーマまたはテーブルのエクスポート](/ja/docs/import-export/export/)：テーブル、構造とデータ、ファイル形式の選択。
- [SQLスクリプトのインポート](/ja/docs/import-export/import/)：スキーマに対するダンプの実行と、エラー発生時の動作。

## その他のエクスポート

- **クエリ結果**：クエリタブの結果の上にある**エクスポート**ボタンで、結果をJSON、CSV、PHP配列、SQLの`INSERT`文として保存できます。
- **保存した接続**：**設定 → データ**では、データベースではなく接続を、パスワードで暗号化したファイルへエクスポートします。

エクスポートとインポートはバックグラウンドの別プロセスで実行されるため、その間もAntaresで作業を続けられます。
