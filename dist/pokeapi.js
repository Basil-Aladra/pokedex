export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    #cache;
    constructor(cache) {
        this.#cache = cache;
    }
    async fetchLocations(pageURL) {
        const url = pageURL ?? `${PokeAPI.baseURL}/location-area?offset=0&limit=20`;
        const cached = this.#cache.get(url);
        if (cached)
            return cached;
        const res = await fetch(url);
        if (!res.ok)
            throw new Error(`PokeAPI error: ${res.status} ${res.statusText}`);
        const data = (await res.json());
        this.#cache.add(url, data);
        return data;
    }
    async fetchLocation(locationName) {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
        const cached = this.#cache.get(url);
        if (cached)
            return cached;
        const res = await fetch(url);
        if (!res.ok)
            throw new Error(`PokeAPI error: ${res.status} ${res.statusText}`);
        const data = (await res.json());
        this.#cache.add(url, data);
        return data;
    }
    async fetchPokemon(pokemonName) {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
        const cached = this.#cache.get(url);
        if (cached)
            return cached;
        const res = await fetch(url);
        if (!res.ok)
            throw new Error(`PokeAPI error: ${res.status} ${res.statusText}`);
        const data = (await res.json());
        this.#cache.add(url, data);
        return data;
    }
}
