import { State } from "./state.js";

export function cleanInput(input: string): string[] {
    return input.toLowerCase().split(/\s+/).filter(Boolean);
}

export async function startREPL(state: State) {
    state.readline.prompt();

    state.readline.on('line', async (input: string) => {
        const words = cleanInput(input);
        if (words.length === 0) {
            state.readline.prompt();
            return;
        }

        const commandName = words[0];
        const args = words.slice(1)
        const cmd = state.commands[commandName];

        if (!cmd) {
            console.log("Unknown command");
            state.readline.prompt();
            return;
        }

        try {
            await cmd.callback(state, ...args);
        } catch (err) {
            console.log((err as Error).message);
        }

        state.readline.prompt();
    });
}

