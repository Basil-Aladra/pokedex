export function cleanInput(input) {
    const normalized = input.trim().toLowerCase();
    if (normalized === "")
        return [];
    return normalized.split(/\s+/);
}
export function startREPL(state) {
    const rl = state.rl;
    rl.prompt();
    rl.on("line", async (line) => {
        const words = cleanInput(line);
        if (words.length === 0) {
            rl.prompt();
            return;
        }
        const cmdName = words[0];
        const args = words.slice(1);
        const cmd = state.commands[cmdName];
        if (!cmd) {
            console.log("Unknown command");
            rl.prompt();
            return;
        }
        try {
            await cmd.callback(state, ...args);
        }
        catch (err) {
            console.log(err.message ?? String(err));
        }
        rl.prompt();
    });
}
