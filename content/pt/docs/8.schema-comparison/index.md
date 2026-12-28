---
title: Comparação de esquemas
fullTitle: Comparar dois esquemas
author: Fabio Di Stasio
description: "Veja as diferenças entre dois esquemas de banco de dados com o Antares SQL, como homologação e produção: tabelas, colunas, índices, views e rotinas lado a lado, em MySQL, MariaDB, PostgreSQL, SQLite, Firebird SQL, SQL Server e DuckDB."
head:
   title: Comparar dois esquemas de banco de dados | Antares SQL
---

Falta no banco de produção uma coluna que existe na homologação? O Antares compara a **estrutura** de dois esquemas e mostra o que é diferente: tabelas com colunas, índices e chaves, views, triggers e rotinas. A partir das diferenças, ele pode escrever o [script que os deixa iguais](/pt/docs/schema-comparison/migration-script/).

A comparação só lê: não muda nada e não lê as linhas.

Os rótulos desta aba ainda não estão traduzidos no app: este guia os cita como você os vê.

## Comparar

1. Clique com o botão direito em um esquema no explorador e escolha **Compare with…**. Uma aba se abre com esse esquema como **Source** (origem): como as coisas deveriam ser.
2. Em **Destination** (destino), escolha a conexão e o esquema com que comparar. Se a conexão estiver fechada, o Antares a abre.
3. Clique em **Compare**.

![Dois esquemas comparados: a lista de diferenças e uma view lado a lado](/images/docs/schema-comparison.webp){width="1920" height="1200"}

Os dois esquemas podem estar na mesma conexão ou em duas diferentes, mas devem ser da **mesma engine**. MySQL e MariaDB contam como a mesma.

A seta entre os dois lados os troca. **Compare again** (<kbd>F5</kbd>) lê os dois esquemas de novo.

## Ler as diferenças

A lista à esquerda tem todos os objetos, com uma cor e um ícone:

| | Significado |
|---|---|
| Verde | **Only in the source**: o destino não o tem |
| Amarelo | **Different**: diferente nos dois esquemas |
| Vermelho | **Only in the destination**: só existe no destino |

Os objetos iguais ficam ocultos: o botão **=** acima da lista os mostra. Selecione um objeto para ver os detalhes: as propriedades que mudam em uma tabela, as duas definições lado a lado em uma view ou rotina.

Um triângulo marca o que merece atenção se você igualar o destino à origem: uma mudança que **pode falhar** por causa das linhas existentes, ou uma que **perde dados**.

## Comparar também

Algumas diferenças raramente importam: o Antares as deixa de fora e diz quantas são. No **Resumo**, no topo da lista, **Compare also** as adiciona:

- ordem das colunas;
- comentários;
- conjuntos de caracteres e collations;
- definers;
- opções de armazenamento das tabelas.

O resumo também lista o que **não é comparado**, por exemplo partições ou extensões, se os esquemas as tiverem.

## Guias

- [Gerar o script de migração](/pt/docs/schema-comparison/migration-script/): escolher as diferenças, verificar os dados, executar o script.

## Bom saber

- **Depois de reiniciar**, a aba continua lá com os dois esquemas escolhidos: clique em **Compare** para lê-los de novo.
- **Para levar também as linhas**, [copie o esquema](/pt/docs/import-export/copy/).
