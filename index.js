const pokemonsObj = require('./pokemon.json');

// transforma em array
const pokemons = Object.values(pokemonsObj);

console.log('Total de Pokémon:', pokemons.length);
console.log('Primeiro Pokémon:', pokemons[0]);

// média de ataque de todos os Pokémons
function mediaAtaque() {
    const soma = pokemons.reduce((acc, p) => acc + p.attack, 0);
    return soma / pokemons.length;
}

console.log('Média de ataque:', mediaAtaque());

// top N Pokémon por ataque
function topAtaque(n = 10) {
    const ordenados = [...pokemons].sort((a,b) => b.attack - a.attack);
    return ordenados.slice(0, n).map(p => ({
        name: p.name,
        type: p.type,
        attack: p.attack
    }));
}

console.log('Top 10 por ataque:');
console.log(topAtaque());

// filtra por tipo e ataque mínimo
function filtrarPorTipoEAtk(tipo, minAtk) {
    return pokemons
    .filter(p => p.type.includes(tipo) && p.attack >= minAtk)
    .map(p => ({ name: p.name, type: p.type, attack: p.attack }));
}

console.log(filtrarPorTipoEAtk('Fire', 100));

// contagem de Pokémon por tipo
function contagemPorTipo() {
    return pokemons.reduce((acc, p) => {
        p.type.forEach(t => {
            acc[t] = (acc[t] || 0) + 1;
        });
        return acc;
    }, {});
}

console.log('Contage por tipo:');
console.log(contagemPorTipo());

// média de ataque por tipo
function mediaAtaquePorTipo() {
    const grupos = {};

    pokemons.forEach(p => {
        p.type.forEach(t => {
            if (!grupos[t]) grupos[t] = { soma: 0, qtd: 0 };
            grupos[t].soma += p.attack;
            grupos[t].qtd += 1;
        });
    });

    const resultado = {};
    Object.keys(grupos).forEach(t => {
        resultado[t] = grupos[t].soma / grupos[t].qtd;
    });

    return resultado;
}

console.log(mediaAtaquePorTipo());