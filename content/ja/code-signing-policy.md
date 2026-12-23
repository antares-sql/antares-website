---
navigation: false
title: Code signing policy
fullTitle: Code signing policy
description: "Antares SQL の Windows 版の署名について。SignPath.io による無料のコード署名と、SignPath Foundation の証明書を使用しています。"
head:
   title: Code signing policy | Antares SQL
---

Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by [SignPath Foundation](https://signpath.org).

## 署名の対象

[GitHub のリリース](https://github.com/antares-sql/antares/releases)で公開している Windows 用インストーラーとポータブル版です。[公開されているソースコード](https://github.com/antares-sql/antares)から [GitHub Actions](https://github.com/antares-sql/antares/actions) でビルドされ、各リリースは署名の前に手動で承認されます。

これまでに公開されたバージョンはまだ署名されていません。署名は今後のリリースから始まります。

## 役割

- コミッターとレビュアー: [Fabio286](https://github.com/Fabio286)
- 承認者: [Fabio286](https://github.com/Fabio286)

## プライバシー

Antares SQL は個人データや使用統計を収集しません。[プライバシーポリシー](/ja/_privacy/)をご覧ください。

接続先のデータベースのほかに、アプリは起動時の更新の確認（およびダウンロード）、リリースノートの表示、テーマギャラリーの表示のために GitHub に接続します。任意で使用できる AI エージェントは、選択したエージェントにのみデータを送信します。
