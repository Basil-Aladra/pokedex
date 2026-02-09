export async function commandExplore(state, areaName) {
    if (!areaName) {
        console.log("Unknown command");
        return;
    }
    console.log(`Exploring ${areaName}...`);
    const data = (await state.pokeapi.fetchLocation(areaName));
    console.log("Found Pokemon:");
    for (const enc of data.pokemon_encounters) {
        console.log(` - ${enc.pokemon.name}`);
    }
}
