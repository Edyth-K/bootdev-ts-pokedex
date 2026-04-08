import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error("You must provide a Pokemon name.")
    }

    const pokemonName = args[0];
    const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);

    console.log(`Throwing a Pokeball at ${pokemon.name}...`)

    let catchRate = calculatePercentage(pokemon.base_experience)
    let catchAttemptPercentage = Math.random()
    if (catchRate > catchAttemptPercentage) {
        //Pokemon Caught
        console.log(`${pokemon.name} was caught!`)
        state.pokedex[pokemonName] = pokemon;
    } else {
        //Pokemon Escaped
        console.log(`${pokemon.name} escaped!`)
    }

}

function calculatePercentage(num: number): number {
  if (num <= 300) return 1.0;
  
  // Scale from 300-650, dropping from 1.0 to 0.5
  return 0.5 + 0.5 * Math.pow((650 - num) / 350, 3);
}