import type { State } from "./state.js";

type LocationAreaResponse = {
  name: string;
  pokemon_encounters: Array<{
    pokemon: { name: string; url: string };
  }>;
};

export async function commandExplore(state: State, areaName?: string): Promise<void> {
  if (!areaName) {
    console.log("Unknown command");
    return;
  }

  console.log(`Exploring ${areaName}...`);

  const data = (await state.pokeapi.fetchLocation(areaName)) as unknown as LocationAreaResponse;

  console.log("Found Pokemon:");
  for (const enc of data.pokemon_encounters) {
    console.log(` - ${enc.pokemon.name}`);
  }
}
