import { T } from "vitest/dist/chunks/traces.d.402V_yFI.js";
import { Pokemon } from "./pokeapi.js";
import type { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error("You must provide a pokemon name.")
    }

    const pokemonName = args[0];
    if (state.pokedex[pokemonName]) {
        inspectPokemon(state.pokedex[pokemonName])
    } else {
        console.log(`${pokemonName} has not been caught`)
    }

}

function inspectPokemon(pokemon: Pokemon): void {
    console.log(`Name: ${pokemon.name}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);
    console.log("Stats:")
    for (const stat of pokemon.stats) {
        console.log(`  -${stat.stat.name}: ${stat.base_stat}`)
    }
    console.log("Types:")
    for (const type of pokemon.types) {
        console.log(`  - ${type.type.name}`)
    }
}