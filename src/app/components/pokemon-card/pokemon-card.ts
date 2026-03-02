import { Component, Input } from '@angular/core';
import { PokemonListItem } from '../../models/pokemonlist';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-pokemon-card',
  standalone: true,
  imports: [RouterLink], 
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.css'
})
export class PokemonCard {
  @Input() pokemon!: PokemonListItem;

  getPokemonImagem(url: string) {
    if (!url) return '';
    const segments = url.split('/').filter(part => !!part);
    const id = segments[segments.length - 1];
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  }
}