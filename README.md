# Pokémon Data (Node.js)

Pequeno projeto de **análise de dados** usando Node.js e um dataset de Pokémon em JSON.

## Tecnologias

- Node.js (CommonJS)
- JavaScript moderno (map, filter, reduce)
- Dataset `pokemon.json` (nome, tipos, total, hp, attack, etc.)

## Como rodar

1. Clonar o repositório:

git clone https://github.com/vicbaltazar/pokemon-data.git
cd pokemon-data


2. Instalar dependências (se precisar no futuro):
3. Executar o script principal:

node index.js


## O que o script faz

- Carrega o arquivo `pokemon.json` e transforma em um array de objetos.
- Calcula:
  - Total de Pokémon no dataset.
  - Média de ataque de todos os Pokémon.
  - Top 10 Pokémon por ataque.
  - Lista de Pokémon de um tipo específico com ataque mínimo (ex.: Fire com ataque ≥ 100).
  - Contagem de Pokémon por tipo.
  - Média de ataque por tipo.
