export async function commandPokedex(state) {
    const names = Object.keys(state.pokedex);
    console.log("Your Pokedex:");
    if (names.length === 0) {
        return;
    }
    for (const name of names) {
        console.log(` - ${name}`);
    }
}
