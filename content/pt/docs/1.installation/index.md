---
title: Instalação
fullTitle: Instalar o Antares SQL
author: Fabio Di Stasio
description: Baixe e instale o Antares SQL, o cliente SQL livre e de código aberto, no Windows, macOS e Linux. Qual pacote escolher, versões estáveis e beta, e como funcionam as atualizações.
head:
   title: Instalar o Antares SQL no Windows, macOS e Linux | Antares SQL
---

O Antares SQL é gratuito e de código aberto, sem versão paga nem conta para criar. Ele roda no Windows, macOS e Linux, e cada pacote contém o mesmo app com os mesmos recursos.

![Antares SQL com uma tabela do MySQL aberta: à esquerda as conexões, depois o explorador e os dados](/images/docs/main-window.webp){width="1920" height="1200"}

Baixe-o na [página de downloads](/pt/downloads/): ela destaca os arquivos certos para o seu sistema.

## Escolha um pacote

| Sistema | Pacotes | Guia |
|---|---|---|
| **Windows** 10 e 11 (x64; ARM64 a partir da próxima versão) | Instalador (`.exe`), `.exe` portátil, Microsoft Store | [Windows](/pt/docs/installation/windows/) |
| **macOS** (Apple Silicon e Intel) | `.dmg` | [macOS](/pt/docs/installation/macos/) |
| **Linux** (x64 e ARM64) | Flatpak, Snap, AUR, repositório APT, `.deb`, AppImage | [Linux](/pt/docs/installation/linux/) |

O Antares não tem orçamento para certificados de assinatura de código, então fora da Microsoft Store o seu sistema pode mostrar um aviso na primeira vez que você o abrir. Os guias acima mostram como passar por ele.

## Estável, beta e nightly

- **Estável**: a versão recomendada.
- **Beta**: as novidades da próxima versão estável, algumas semanas antes. As versões beta estão na [página de downloads](/pt/downloads/) e no [GitHub](https://github.com/antares-sql/antares/releases){:target="_blank"}.
- **Nightly**: compilada toda noite a partir do branch de desenvolvimento, só para testes. Pode quebrar.

As conexões e configurações são compartilhadas entre a versão estável e a beta: você pode alternar entre elas.

## Atualizações

| Pacote | Como é atualizado |
|---|---|
| Instalador do Windows, AppImage | O Antares procura atualizações e as instala ao reiniciar (**Opções → Atualizar**) |
| Microsoft Store, Flatpak, Snap | Pela loja, como os outros apps |
| Repositório APT, AUR | Com o seu gerenciador de pacotes (`apt upgrade`, o seu helper do AUR) |
| macOS, Windows portátil, `.deb` baixado manualmente | Baixe a nova versão e instale por cima da antiga |

Para receber as versões beta pelo atualizador, ative **Incluir atualizações beta** em **Opções → Atualizar**.

## Requisitos

- Um sistema de 64 bits. Em ARM, o Antares roda no macOS (Apple Silicon) e no Linux (ARM64), e a partir da próxima versão também no Windows (ARM64).
- Mais nada: o SQLite vem embutido e os drivers dos outros bancos de dados fazem parte do app. Você só precisa de acesso a um servidor de banco de dados.

Próximo passo: [crie a sua primeira conexão](/pt/docs/connections/).
