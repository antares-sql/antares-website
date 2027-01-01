---
title: インストール
fullTitle: Antares SQLのインストール
author: Fabio Di Stasio
description: 無料・オープンソースのSQLクライアントAntares SQLをWindows、macOS、Linuxにダウンロードしてインストールする方法、パッケージの選び方、安定版・ベータ版、アップデート方法。
head:
   title: Windows、macOS、LinuxへのAntares SQLインストール | Antares SQL
---

Antares SQLは無料のオープンソースソフトウェアで、有料版もアカウント作成も不要です。Windows、macOS、Linuxで動作し、すべてのパッケージに同じアプリと同じ機能が含まれています。

![MySQLのテーブルを開いたAntares SQL：左に接続、その隣にエクスプローラーとデータ](/images/docs/main-window.webp){width="1920" height="1200"}

[ダウンロードページ](/ja/downloads/)からダウンロードでき、利用中のシステムに適したファイルがハイライト表示されます。

## パッケージの選択

| システム | パッケージ | ガイド |
|---|---|---|
| **Windows** 10および11（x64、次のバージョンからはARM64も対応） | インストーラー（`.exe`）、ポータブル版`.exe`、Microsoft Store | [Windows](/ja/docs/installation/windows/) |
| **macOS**（Apple SiliconおよびIntel） | `.dmg` | [macOS](/ja/docs/installation/macos/) |
| **Linux**（x64およびARM64） | Flatpak、Snap、AUR、APTリポジトリ、`.deb`、AppImage | [Linux](/ja/docs/installation/linux/) |

Antaresはコード署名証明書の予算を確保していないため、Microsoft Store以外では初回起動時にシステムから警告が表示されることがあります。上記ガイドで警告を回避する方法を確認できます。

## 安定版、ベータ版、Nightly

- **安定版**：推奨バージョン。
- **ベータ版**：次の安定版に含まれる新機能を数週間先に試せる版。ベータ版は[ダウンロードページ](/ja/downloads/)と[GitHub](https://github.com/antares-sql/antares/releases){:target="_blank"}で入手できます。
- **Nightly**：テスト用に開発ブランチから毎晩ビルドされる版。動作しなくなる可能性があります。

接続情報と設定は安定版とベータ版で共有されるため、バージョンを切り替えられます。

## 更新

| パッケージ | 更新方法 |
|---|---|
| Windowsインストーラー、AppImage | Antaresが更新を確認し、再起動時にインストールします（**設定 → 更新**） |
| Microsoft Store、Flatpak、Snap | 他のアプリと同様にストアから更新 |
| APTリポジトリ、AUR | パッケージマネージャー（`apt upgrade`、AURヘルパー）で更新 |
| macOS、Windowsポータブル版、手動ダウンロードした`.deb` | 新しいバージョンをダウンロードし、古いバージョンに上書きインストール |

アップデーターでベータ版を受け取るには、**設定 → 更新**の**ベータ版アップデートを含む**を有効にします。

## 動作要件

- 64ビットシステム。ARMでは、AntaresはmacOS（Apple Silicon）とLinux（ARM64）で動作し、次のバージョンからはWindows（ARM64）でも動作します。
- その他の要件はありません。SQLiteは組み込まれており、他のデータベース用ドライバーもアプリに含まれています。データベースサーバーへのアクセスだけが必要です。

次のステップ：[最初の接続を作成](/ja/docs/connections/)します。
