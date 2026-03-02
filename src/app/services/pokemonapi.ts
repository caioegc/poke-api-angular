import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Pokemon } from '../models/pokemon';
import { PokemonListResponse } from '../models/pokemonlist';
@Injectable({
  providedIn: 'root',
})
export class PokemonApi {
  private url = "https://pokeapi.co/api/v2"

  constructor(private http: HttpClient){
  }

    getPokemon(nome: string){
      return this.http.get<Pokemon>(`${this.url}/pokemon/${nome}`);
    }

    getAllPokemon(){
      return this.http.get<PokemonListResponse>(`${this.url}/pokemon?limit=32`);
    }

  
}
