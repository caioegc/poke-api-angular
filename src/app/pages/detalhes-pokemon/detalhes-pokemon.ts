import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PokemonApi } from '../../services/pokemonapi';
import { Pokemon } from '../../models/pokemon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detalhes-pokemon',
  standalone: true,
  imports: [CommonModule, RouterLink], 
  templateUrl: './detalhes-pokemon.html',
  styleUrl: './detalhes-pokemon.css'
})
export class DetalhesPokemon implements OnInit {
  pokemonSelecionado: Pokemon | null = null;

  constructor(
    private route: ActivatedRoute,
    private pokemonApi: PokemonApi,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
   
    const nomePokemon = this.route.snapshot.paramMap.get('name');

    if (nomePokemon) {
      this.buscarDetalhes(nomePokemon);
    }
  }

  buscarDetalhes(nome: string) {
    this.pokemonApi.getPokemon(nome).subscribe({
      next: (detalhes) => {
        this.pokemonSelecionado = detalhes;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error("Erro ao buscar detalhes do pokemon:", erro);
      }
    });
  }
}