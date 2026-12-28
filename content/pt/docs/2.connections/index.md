---
title: Conexões
fullTitle: Conectar a um banco de dados
author: Fabio Di Stasio
description: Crie no Antares SQL uma conexão com MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server ou DuckDB. Opções comuns, modo somente leitura, credenciais salvas e pastas.
head:
   title: Conectar a um banco de dados | Antares SQL
---

Uma conexão guarda tudo o que o Antares precisa para chegar a um banco de dados: engine, endereço, credenciais e opções. As conexões são salvas no seu computador e aparecem na barra à esquerda; você pode manter várias abertas ao mesmo tempo, cada uma no seu próprio espaço de trabalho.

Alguns rótulos do formulário de conexão ainda não estão traduzidos no app: estes guias os citam como você os vê.

## Criar uma conexão

1. Clique no botão **+** (**Adicionar Conexão**) na barra à esquerda.
2. Dê um **Nome da Conexão** e escolha o **Cliente**, ou seja, a engine do banco de dados.
3. Preencha o endereço e as credenciais. Cada engine tem a sua página abaixo.
4. Clique em **Testar** para verificar se o Antares consegue se conectar, depois em **Salvar**.

![Uma nova conexão: a lista dos bancos de dados disponíveis](/images/docs/new-connection.webp){width="1920" height="1200"}

A conexão aparece na barra à esquerda. Selecione-a e clique em **Conectar**.

| Engine | Porta padrão | Guia |
|---|---|---|
| MySQL e MariaDB | 3306 | [MySQL e MariaDB](/pt/docs/connections/mysql/) |
| PostgreSQL | 5432 | [PostgreSQL](/pt/docs/connections/postgresql/) |
| SQLite | (um arquivo) | [SQLite](/pt/docs/connections/sqlite/) |
| Firebird SQL | 3050 | [Firebird SQL](/pt/docs/connections/firebird/) |
| SQL Server e Azure SQL | 1433 | [SQL Server](/pt/docs/connections/sqlserver/) |
| DuckDB | (um arquivo) | [DuckDB](/pt/docs/connections/duckdb/) |

Um banco que não é acessível diretamente, por exemplo atrás de um firewall, pode ser alcançado por um [túnel SSH](/pt/docs/connections/ssh-tunnel/). Conexões criptografadas são configuradas na aba [SSL](/pt/docs/connections/ssl/).

## Opções comuns

**Pedir Credenciais**: o Antares não salva o usuário e a senha, e os pede a cada conexão. Útil em computadores compartilhados ou para contas de produção.

**Modo somente leitura** (MySQL, MariaDB, PostgreSQL, SQLite, DuckDB): o próprio banco abre a sessão em somente leitura, então nenhuma consulta sua pode alterar dados ou estrutura, nem uma digitada por engano. Ideal para consultar um banco de produção.

**Single connection** (MySQL, MariaDB, SQL Server): o Antares usa uma só conexão com o servidor em vez de um pequeno pool. Ative quando o servidor permite poucas conexões por usuário.

## Editar uma conexão

Selecione uma conexão fechada na barra à esquerda: no lugar das abas aparecem as configurações dela. Altere-as, clique em **Salvar** e depois em **Conectar**. Se a conexão estiver aberta, clique nela com o botão direito e escolha **Desconectar** antes.

## Organizar as conexões

- **Pastas**: arraste uma conexão sobre outra para criar uma pasta, ou clique com o botão direito numa conexão e escolha **New folder** ou **Move to**. Clique com o botão direito numa pasta para mudar o nome e a cor.
- **Aparência**: clique com o botão direito numa conexão e escolha **Aparência** para dar a ela um rótulo e um ícone, inclusive um seu. Um ícone diferente para os bancos de produção ajuda a evitar erros.
- **Duplicar**: clique com o botão direito numa conexão e escolha **Duplicado** para partir de uma cópia.
- **Levar para outro computador**: **Opções → Data** exporta as suas conexões para um arquivo criptografado com senha, e as importa no outro computador. A partir da próxima versão, pode incluir também notas, consultas salvas, abas abertas, configurações e tema.

## Onde as senhas ficam guardadas

Conexões e senhas ficam no seu computador, criptografadas com uma chave protegida pelo sistema operacional. Elas nunca são enviadas para lugar nenhum, nem para um [agente de IA](/pt/docs/ai-agents/).

## Quando a conexão falha

| Mensagem | Causa provável |
|---|---|
| `ECONNREFUSED` | Nada escuta nesse host e porta: confira a porta e se o servidor aceita conexões remotas. |
| `ETIMEDOUT` ou longa espera | Um firewall bloqueia a porta: libere-a ou use um [túnel SSH](/pt/docs/connections/ssh-tunnel/). |
| `ENOTFOUND` | O nome do host não é resolvido: confira-o ou use o endereço IP. |
| Acesso negado, falha de autenticação | Usuário ou senha errados, ou o usuário não tem permissão a partir do seu endereço. |
| Erros de certificado | Veja [SSL](/pt/docs/connections/ssl/). |

O console na parte de baixo da janela (<kbd>Ctrl</kbd>+<kbd>F12</kbd>, <kbd>Cmd</kbd>+<kbd>F12</kbd> no macOS) mostra as consultas que o Antares executa e os erros completos.
