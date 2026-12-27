---
title: Agentes de IA
fullTitle: Agentes de IA no Antares SQL
author: Fabio Di Stasio
description: Use o seu próprio agente de IA (um modelo local com Ollama, Claude ou GitHub Copilot) para ler a estrutura dos seus bancos de dados e escrever consultas no Antares SQL. O agente nunca executa SQL.
head:
   title: Agentes de IA | Antares SQL
---

O Antares pode trabalhar com um agente de IA da sua escolha: ele lê a estrutura do seu banco de dados e escreve SQL em abas de consulta. **O agente nunca executa uma consulta**: você lê o que ele escreveu e decide se executa.

O recurso é opcional e experimental. Está disponível nas builds beta e nightly, e nada é enviado a um agente até você escrever uma mensagem.

Os rótulos deste recurso no app ainda estão em inglês: este guia os cita do jeito que você os vê.

## Escolha um agente

O Antares não tem um serviço de IA próprio: você usa um agente que já tem, com a sua própria conta e os seus próprios limites.

| Agente | Roda em | Custo | Guia |
|---|---|---|---|
| **Ollama** (integrado) | seu computador | grátis | [Modelos locais com Ollama](/pt/docs/ai-agents/ollama/) |
| **Claude** | nuvem da Anthropic | sua assinatura do Claude | [Claude](/pt/docs/ai-agents/claude/) |
| **GitHub Copilot** | nuvem do GitHub | seu plano do Copilot | [GitHub Copilot](/pt/docs/ai-agents/copilot/) |

Se os seus dados não podem sair do seu computador, use o Ollama: o modelo roda localmente e o Antares fala diretamente com ele.

## Ative

1. Abra **Opções → AI agents** e ative **Enable AI agents**.
2. Em **Add an agent**, escolha um e clique em **Adicionar**. O guia dele explica o que instalar antes.
3. Clique em **Test**: o Antares inicia o agente e verifica se ele consegue usar as ferramentas do Antares.
4. Permita o agente em uma conexão: abra a conexão (desconectada), vá até a aba **AI** e ative **Allow AI agent**.
5. Conecte-se e abra o chat com o botão na barra de título ou com <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd>.

![As configurações dos agentes de IA, com Ollama e Claude](/images/docs/ai-settings.webp){width="1320" height="900"}

Toda conexão começa com o agente desligado: você escolhe onde ele pode olhar.

## Flatpak e Snap

No Linux, Claude, GitHub Copilot e os agentes personalizados são programas instalados no seu sistema, fora do sandbox das versões Flatpak e Snap do Antares. O agente Ollama embutido funciona em todas as versões sem passos extras.

- **Flatpak**: o Antares inicia o agente no seu sistema, mas o Flatpak só pode fazer isso depois que você permitir. Execute uma vez em um terminal e reinicie o Antares:

  ```bash
  flatpak override --user --talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

  Com o [Flatseal](https://flathub.org/apps/com.github.tchx84.Flatseal){:target="_blank"}: selecione Antares SQL e adicione `org.freedesktop.Flatpak` em **Session Bus → Talks**. Sem essa permissão, o **Test** e o chat param com "The agent command was not found".

  A permissão deixa o Antares iniciar qualquer programa do seu sistema, não só o agente: adicione-a só se você usa Claude, Copilot ou um agente personalizado. Para removê-la:

  ```bash
  flatpak override --user --no-talk-name=org.freedesktop.Flatpak it.fabiodistasio.AntaresSQL
  ```

- **Snap**: o sandbox dele não consegue iniciar programas instalados no seu sistema, então só o agente Ollama está disponível. Para usar Claude, Copilot ou um agente personalizado, instale a [versão Flatpak, deb ou AppImage](/pt/docs/installation/linux/).

## O que o agente vê

- **A estrutura** da conexão: esquemas, tabelas, views, colunas, índices, chaves estrangeiras e comentários.
- **Nunca os dados**: ele não tem nenhuma ferramenta que leia linhas.
- **Suas abas de consulta**, só quando você der acesso: as abas que ele mesmo abriu, as que você permite pelo menu da aba (**Allow AI agent access**) ou quando ele pede, e a aba ativa ou as abas que você adiciona ao contexto do chat.
- **Os planos de consulta**, a partir da próxima versão: o plano estimado de uma consulta, sem os valores dos filtros e das condições. Veja [Perguntar ao agente de IA](/pt/docs/query-plans/compare/#perguntar-ao-agente-de-ia).
- **Mais nada**, até onde o Antares consegue garantir: ele recusa qualquer pedido do agente para usar uma ferramenta que não seja dele. O agente Ollama integrado só tem as ferramentas do Antares, e o Claude e o Copilot são iniciados com as próprias ferramentas (shell, arquivos, web) desativadas.

Nenhuma senha ou credencial de conexão é enviada ao agente.

### Ocultar tabelas

Algumas tabelas é melhor deixar de fora, por exemplo usuários, tokens ou hashes de senhas. Uma tabela oculta não existe para o agente, nem mesmo a sua estrutura.

- Na aba **AI** da conexão, escolha tabelas em **Hidden tables**: a lista é lida do banco de dados na primeira vez que você a abre. Remova uma tabela da lista para mostrá-la de novo.
- Com a conexão aberta, clique com o botão direito em uma tabela no explorador e escolha **Hide from the AI agent** (ou **Show to the AI agent**).

![A aba de IA de uma conexão, com o agente permitido](/images/docs/ai-connection.webp){width="1290" height="539"}

## Usando o chat

- Pergunte sobre o banco de dados ou peça uma consulta: o agente a escreve em uma aba de consulta marcada como aba de IA.
- Digite `@` para adicionar um esquema, uma tabela ou outra aba de consulta ao contexto da sua mensagem, e `/` para os comandos do agente.
- Os chips acima da mensagem mostram o contexto que é enviado: o esquema atual e a aba de consulta ativa. Remova um chip para deixá-lo de fora.
- Escolha o modelo abaixo da caixa de mensagem, quando o agente oferecer mais de um.
- As conversas anteriores ficam no histórico, uma lista por conexão; salvá-las pode ser desativado nas opções.

![O chat com o agente, ao lado da consulta que ele escreveu e dos resultados](/images/docs/ai-chat.webp){width="1920" height="1080"}

### Quem executa o SQL

Você. Quando você executa SQL escrito pelo agente, o Antares mostra antes um resumo das instruções. Instruções que destroem dados ou estrutura (`DROP`, `TRUNCATE`, `DELETE` ou `UPDATE` sem `WHERE`) precisam ser confirmadas digitando o nome do objeto.

Um agente que quer alterar algo usa uma alteração proposta: ela espera em uma aba até você revisá-la.

Enquanto o agente tem acesso a uma aba, uma barra no topo avisa; **Revoke access** devolve a aba para você. Se o agente precisar dela de novo, ele pede, e você decide.

## Agentes personalizados

Qualquer agente que fale o [Agent Client Protocol](https://agentclientprotocol.com){:target="_blank"} (ACP) pode ser adicionado com **Add an agent → Custom agent**: defina o comando, os argumentos e as variáveis de ambiente.

O Antares não consegue impedir um agente personalizado de usar as próprias ferramentas (shell, arquivos, web): use um só se confiar na configuração dele. Requisitos, riscos e configuração estão em [Agentes personalizados](/pt/docs/ai-agents/custom/).

## Privacidade

- As mensagens, a estrutura que o agente lê e o SQL das abas no contexto dele vão para o agente que você escolheu, conforme os termos do provedor. Com o Ollama, nada sai do seu computador.
- O agente nunca lê o conteúdo das suas tabelas, mas ainda pode haver dados no SQL das abas (por ex., valores em um `WHERE`) e nos comentários de tabelas e colunas. Valores citados em erros do banco de dados (por ex., um e-mail duplicado) são mascarados antes que o agente os veja.
- Se você trata dados pessoais para uma empresa, use um provedor coberto por um acordo de tratamento de dados com a sua organização, ou um modelo local com o Ollama.
- As conversas salvas ficam no seu computador (as últimas 50). **Clear history** nas opções as apaga.
