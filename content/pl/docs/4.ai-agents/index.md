---
title: Agenci AI
fullTitle: Agenci AI w Antares SQL
author: Fabio Di Stasio
description: Używaj własnego agenta AI (modelu lokalnego z Ollama, Claude lub GitHub Copilot), aby odczytywać strukturę baz danych i pisać zapytania w Antares SQL. Agent nigdy nie uruchamia SQL.
head:
   title: Agenci AI | Antares SQL
---

Antares może współpracować z wybranym przez ciebie agentem AI: agent odczytuje strukturę bazy danych i pisze SQL w kartach zapytań. **Agent nigdy nie uruchamia zapytań**: czytasz to, co napisał, i decydujesz, czy to uruchomić.

Ta funkcja jest opcjonalna i eksperymentalna. Jest dostępna w wersjach beta i nightly, a do agenta nic nie jest wysyłane, dopóki nie napiszesz wiadomości.

Etykiety tej funkcji w aplikacji są jeszcze po angielsku: ten przewodnik podaje je tak, jak je widzisz.

## Wybór agenta

Antares nie ma własnej usługi AI: korzystasz z agenta, którego już masz, z jego kontem i limitami.

| Agent | Gdzie działa | Koszt | Przewodnik |
|---|---|---|---|
| **Ollama** (wbudowany) | na twoim komputerze | za darmo | [Modele lokalne z Ollama](/pl/docs/ai-agents/ollama/) |
| **Claude** | chmura Anthropic | twój plan Claude | [Claude](/pl/docs/ai-agents/claude/) |
| **GitHub Copilot** | chmura GitHub | twój plan Copilot | [GitHub Copilot](/pl/docs/ai-agents/copilot/) |

Jeśli dane nie mogą opuszczać twojego komputera, użyj Ollama: model działa lokalnie, a Antares komunikuje się z nim bezpośrednio.

## Włączanie

1. Otwórz **Ustawienia → AI agents** i włącz **Enable AI agents**.
2. W sekcji **Add an agent** wybierz agenta i naciśnij **Dodaj**. Jego przewodnik wyjaśnia, co najpierw zainstalować.
3. Naciśnij **Test**: Antares uruchomi agenta i sprawdzi, czy może on używać narzędzi Antares.
4. Zezwól agentowi na połączenie: otwórz ustawienia połączenia (gdy jest rozłączone), przejdź na kartę **AI** i włącz **Allow AI agent**.
5. Połącz się, a potem otwórz czat przyciskiem na pasku tytułu lub skrótem <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd>.

![Ustawienia agentów AI, z Ollamą i Claude](/images/docs/ai-settings.webp){width="1320" height="900"}

W każdym połączeniu agent jest początkowo wyłączony: to ty wybierasz, gdzie może zaglądać.

## Flatpak i Snap

W systemie Linux Claude, GitHub Copilot i agenci niestandardowi to programy zainstalowane w twoim systemie, poza piaskownicą wersji Flatpak i Snap aplikacji Antares. Wbudowany agent Ollama działa w każdej wersji bez dodatkowych kroków.

- **Flatpak**: Antares uruchamia agenta w twoim systemie, ale Flatpak może to zrobić dopiero za twoją zgodą. Uruchom to raz w terminalu, a potem zrestartuj Antares:

  ```bash
  flatpak override --user --talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

  W programie [Flatseal](https://flathub.org/apps/com.github.tchx84.Flatseal){:target="_blank"}: wybierz Antares SQL i dodaj `org.freedesktop.Flatpak` w **Session Bus → Talks**. Bez tego uprawnienia **Test** i czat kończą się komunikatem „The agent command was not found”.

  To uprawnienie pozwala Antares uruchamiać dowolny program w twoim systemie, nie tylko agenta: dodaj je tylko wtedy, gdy używasz Claude, Copilot lub agenta niestandardowego. Aby je usunąć:

  ```bash
  flatpak override --user --no-talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

- **Snap**: jego piaskownica nie może uruchamiać programów zainstalowanych w systemie, więc dostępny jest tylko agent Ollama. Aby używać Claude, Copilot lub agenta niestandardowego, zainstaluj [wersję Flatpak, deb lub AppImage](/pl/docs/installation/linux/).

## Co widzi agent

- **Strukturę** połączenia: schematy, tabele, widoki, kolumny, indeksy, klucze obce i komentarze.
- **Nigdy dane**: nie ma narzędzia, które odczytuje wiersze.
- **Twoje karty zapytań**, tylko gdy dasz mu dostęp: karty, które sam otworzył, karty, na które zezwolisz z menu karty (**Allow AI agent access**) lub gdy o to poprosi, oraz aktywną kartę lub karty dodane do kontekstu czatu.
- **Plany zapytań**, od następnej wersji: szacowany plan zapytania, bez wartości jego filtrów i warunków. Zobacz [Pytanie agenta AI](/pl/docs/query-plans/compare/#pytanie-agenta-ai).
- **Nic więcej**, na tyle, na ile Antares może to wyegzekwować: odrzuca każdą prośbę agenta o użycie narzędzia spoza własnych. Wbudowany agent Ollama ma tylko narzędzia Antares, a Claude i Copilot są uruchamiane z wyłączonymi własnymi narzędziami (powłoka, pliki, sieć).

Żadne hasło ani dane uwierzytelniające połączenia nigdy nie są wysyłane do agenta.

### Ukrywanie tabel

Niektóre tabele lepiej pominąć, na przykład użytkowników, tokeny czy skróty haseł. Ukryta tabela dla agenta nie istnieje, nie widzi nawet jej struktury.

- Na karcie **AI** połączenia wybierz tabele w **Hidden tables**: lista jest odczytywana z bazy danych przy pierwszym otwarciu. Usuń tabelę z listy, aby znów ją pokazać.
- Przy otwartym połączeniu kliknij tabelę w eksploratorze prawym przyciskiem myszy i wybierz **Hide from the AI agent** (lub **Show to the AI agent**).

![Karta AI połączenia, z dozwolonym agentem](/images/docs/ai-connection.webp){width="1290" height="539"}

## Korzystanie z czatu

- Zapytaj o bazę danych albo poproś o zapytanie: agent napisze je w karcie zapytania oznaczonej jako karta AI.
- Wpisz `@`, aby dodać do kontekstu wiadomości schemat, tabelę lub inną kartę zapytania, oraz `/`, aby użyć poleceń agenta.
- Znaczniki nad wiadomością pokazują wysyłany kontekst: bieżący schemat i aktywną kartę zapytania. Usuń znacznik, aby pominąć dany element.
- Wybierz model pod polem wiadomości, jeśli agent oferuje więcej niż jeden.
- Poprzednie czaty znajdziesz w historii czatów, osobnej dla każdego połączenia; ich zapisywanie można wyłączyć w ustawieniach.

![Czat z agentem obok napisanego przez niego zapytania i jego wyników](/images/docs/ai-chat.webp){width="1920" height="1080"}

### Kto uruchamia SQL

Ty. Gdy uruchamiasz SQL napisany przez agenta, Antares najpierw pokazuje podsumowanie instrukcji. Instrukcje niszczące dane lub strukturę (`DROP`, `TRUNCATE`, `DELETE` lub `UPDATE` bez `WHERE`) trzeba potwierdzić, wpisując nazwę obiektu.

Agent, który chce coś zmienić, przygotowuje propozycję zmiany: czeka ona w karcie, aż ją sprawdzisz.

Gdy agent ma dostęp do karty, informuje o tym pasek u góry; **Revoke access** oddaje kartę tobie. Jeśli agent znów jej potrzebuje, pyta, a ty decydujesz.

## Agenci niestandardowi

Dowolnego agenta obsługującego [Agent Client Protocol](https://agentclientprotocol.com){:target="_blank"} (ACP) można dodać przez **Add an agent → Custom agent**: podaj jego polecenie, argumenty i zmienne środowiskowe.

Antares nie może powstrzymać agenta niestandardowego przed używaniem własnych narzędzi (powłoka, pliki, sieć): korzystaj z niego tylko wtedy, gdy ufasz jego konfiguracji. Wymagania, zagrożenia i konfigurację opisuje strona [Agenci niestandardowi](/pl/docs/ai-agents/custom/).

## Prywatność

- Wiadomości, struktura odczytywana przez agenta i SQL kart w jego kontekście trafiają do wybranego przez ciebie agenta, na warunkach jego dostawcy. Z Ollama nic nie opuszcza twojego komputera.
- Agent nigdy nie odczytuje zawartości tabel, ale dane mogą znaleźć się w kodzie SQL kart (np. wartości w `WHERE`) oraz w komentarzach tabel i kolumn. Wartości cytowane w błędach bazy danych (np. zduplikowany adres e-mail) są maskowane, zanim zobaczy je agent.
- Jeśli przetwarzasz dane osobowe dla firmy, korzystaj z dostawcy objętego umową powierzenia przetwarzania danych z twoją organizacją albo z modelu lokalnego z Ollama.
- Zapisane czaty pozostają na twoim komputerze (ostatnie 50). **Clear history** w ustawieniach usuwa je.
