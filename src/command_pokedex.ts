import type { State } from "./state.js";

export async function commandPokedex(state: State) {
    console.log("Your Pokedex:")
    for (const [name, _] of Object.entries(state.pokedex)) {
        console.log(` - ${name}`);
    }
}