import type { State } from "./state.js";

export async function commandCatch(state: State, pokemonName?: string): Promise<void> {
  if (!pokemonName) {
    console.log("Unknown command");
    return;
  }

  const name = pokemonName.toLowerCase();
  console.log(`Throwing a Pokeball at ${name}...`);

  const pokemon = await state.pokeapi.fetchPokemon(name);

  const chance = Math.max(0.15, 1 - pokemon.base_experience / 400);
  const roll = Math.random();

  if (roll < chance) {
    state.pokedex[pokemon.name.toLowerCase()] = pokemon;
    console.log(`${pokemon.name} was caught!`);
  } else {
    console.log(`${pokemon.name} escaped!`);
  }
}
