import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms'; 
import { PokemonApi } from '../../services/pokemonapi';
import { PokemonListItem } from '../../models/pokemonlist';
import { PokemonCard } from '../../components/pokemon-card/pokemon-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, PokemonCard], 
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  pokemons: PokemonListItem[] = [];
  pokemonsOriginais: PokemonListItem[] = [];
  
  termoPesquisa: string = ''; 

  constructor(
    private pokemonApi: PokemonApi,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.pokemonApi.getAllPokemon().subscribe({
      next: (response) => {
        this.pokemons = response.results;
        this.pokemonsOriginais = response.results;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("Erro na chamada da API:", err);
      }
    });
  }

  filtrarPokemon() {
    if (!this.termoPesquisa) {
      this.pokemons = [...this.pokemonsOriginais];
    } else {
      const valorDigitado = this.termoPesquisa.toLowerCase();
      this.pokemons = this.pokemonsOriginais.filter(pokemon => 
        pokemon.name.toLowerCase().includes(valorDigitado)
      );
    }
    this.cdr.detectChanges(); 
  }

  getPokemonImagem(url: string) {
    if (!url) return '';
    const segments = url.split('/').filter(part => !!part);
    const id = segments[segments.length - 1];
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  }
}