---
title: Instalacja
fullTitle: Instalacja Antares SQL
author: Fabio Di Stasio
description: Pobierz i zainstaluj Antares SQL, darmowego klienta SQL o otwartym kodzie, w systemach Windows, macOS i Linux. Jaki pakiet wybrać, wersje stabilne i beta oraz jak działają aktualizacje.
head:
   title: Instalacja Antares SQL w systemach Windows, macOS i Linux | Antares SQL
---

Antares SQL jest darmowy i ma otwarty kod: nie ma płatnej wersji i nie trzeba zakładać konta. Działa w systemach Windows, macOS i Linux, a każdy pakiet zawiera tę samą aplikację z tymi samymi funkcjami.

![Antares SQL z otwartą tabelą MySQL: po lewej połączenia, dalej eksplorator i dane](/images/docs/main-window.webp){width="1920" height="1200"}

Pobierz go ze [strony pobierania](/pl/downloads/), która wyróżnia pliki odpowiednie dla twojego systemu.

## Wybór pakietu

| System | Pakiety | Przewodnik |
|---|---|---|
| **Windows** 10 i 11 (x64; ARM64 od następnej wersji) | Instalator (`.exe`), przenośny `.exe`, Microsoft Store | [Windows](/pl/docs/installation/windows/) |
| **macOS** (Apple Silicon i Intel) | `.dmg` | [macOS](/pl/docs/installation/macos/) |
| **Linux** (x64 i ARM64) | Flatpak, Snap, AUR, repozytorium APT, `.deb`, AppImage | [Linux](/pl/docs/installation/linux/) |

Antares nie ma budżetu na certyfikaty do podpisywania kodu, więc poza Microsoft Store system może wyświetlić ostrzeżenie przy pierwszym uruchomieniu. Powyższe przewodniki pokazują, jak sobie z nim poradzić.

## Wersje stabilna, beta i nightly

- **Stabilna**: wersja zalecana.
- **Beta**: nowe funkcje następnej wersji stabilnej, kilka tygodni wcześniej. Wersje beta znajdziesz na [stronie pobierania](/pl/downloads/) i na [GitHubie](https://github.com/antares-sql/antares/releases){:target="_blank"}.
- **Nightly**: budowana każdej nocy z gałęzi deweloperskiej, wyłącznie do testów. Może nie działać poprawnie.

Wersje stabilna i beta korzystają z tych samych połączeń i ustawień: możesz swobodnie przechodzić z jednej na drugą.

## Aktualizacje

| Pakiet | Jak się aktualizuje |
|---|---|
| Instalator dla Windows, AppImage | Antares sprawdza aktualizacje i instaluje je przy ponownym uruchomieniu (**Ustawienia → Aktualizacja**) |
| Microsoft Store, Flatpak, Snap | Ze sklepu, jak inne aplikacje |
| Repozytorium APT, AUR | Przez menedżer pakietów (`apt upgrade`, twój pomocnik AUR) |
| macOS, wersja przenośna dla Windows, ręcznie pobrany `.deb` | Pobierz nową wersję i zainstaluj ją na starej |

Aby otrzymywać wersje beta przez mechanizm aktualizacji, włącz **Uwzględnij aktualizacje beta** w **Ustawienia → Aktualizacja**.

## Wymagania

- System 64-bitowy. Na ARM Antares działa w systemach macOS (Apple Silicon) i Linux (ARM64), a od następnej wersji także w Windows (ARM64).
- Nic więcej: SQLite jest wbudowany, a sterowniki pozostałych baz danych są częścią aplikacji. Potrzebujesz tylko dostępu do serwera bazy danych.

Następny krok: [utwórz pierwsze połączenie](/pl/docs/connections/).
