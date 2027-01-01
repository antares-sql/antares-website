---
title: 安装
fullTitle: 安装 Antares SQL
author: Fabio Di Stasio
description: 在 Windows、macOS 和 Linux 上下载并安装免费开源的 SQL 客户端 Antares SQL；了解应选择哪个安装包，以及稳定版、Beta 版和更新机制。
head:
   title: 在 Windows、macOS 和 Linux 上安装 Antares SQL | Antares SQL
---

Antares SQL 免费且开源，没有付费版本，也无需创建账户。它可运行于 Windows、macOS 和 Linux，每个安装包都包含具有相同功能的应用。

![打开了一张 MySQL 表的 Antares SQL：左侧是连接，旁边是资源管理器和数据](/images/docs/main-window.webp){width="1920" height="1200"}

请从[下载页面](/zh/downloads/)下载，页面会突出显示适合你系统的文件。

## 选择安装包

| 系统 | 安装包 | 指南 |
|---|---|---|
| **Windows** 10 和 11（x64；从下一版本起支持 ARM64） | 安装程序（`.exe`）、便携版 `.exe`、Microsoft Store | [Windows](/zh/docs/installation/windows/) |
| **macOS**（Apple Silicon 和 Intel） | `.dmg` | [macOS](/zh/docs/installation/macos/) |
| **Linux**（x64 和 ARM64） | Flatpak、Snap、AUR、APT 软件源、`.deb`、AppImage | [Linux](/zh/docs/installation/linux/) |

Antares 无法负担代码签名证书的费用，因此在 Microsoft Store 之外首次打开时，系统可能会发出警告。上述指南说明了如何绕过警告。

## 稳定版、Beta 版和 Nightly 版

- **稳定版**：推荐版本。
- **Beta 版**：提前几周体验下一个稳定版本的新功能。Beta 版本可在[下载页面](/zh/downloads/)和 [GitHub](https://github.com/antares-sql/antares/releases){:target="_blank"} 获取。
- **Nightly 版**：每晚根据开发分支构建，仅供测试，可能无法正常运行。

稳定版和 Beta 版共享你的连接和设置：你可以在两者之间切换。

## 更新

| 安装包 | 更新方式 |
|---|---|
| Windows 安装程序、AppImage | Antares 会检查更新，并在重启应用时安装（**设置 → 更新**） |
| Microsoft Store、Flatpak、Snap | 与其他应用一样，通过应用商店更新 |
| APT 软件源、AUR | 使用软件包管理器（`apt upgrade`、AUR 助手） |
| macOS、Windows 便携版、手动下载的 `.deb` | 下载新版本并覆盖旧版本安装 |

若要通过更新器接收 Beta 版本，请在**设置 → 更新**中启用**包含测试版更新**。

## 系统要求

- 64 位系统。在 ARM 平台上，Antares 可运行于 macOS（Apple Silicon）和 Linux（ARM64），从下一版本起也可运行于 Windows（ARM64）。
- 无需其他安装：SQLite 已内置，其他数据库的驱动也包含在应用中。你只需要能够访问数据库服务器。

下一步：[创建第一个连接](/zh/docs/connections/)。
