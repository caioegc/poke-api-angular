import { TestBed } from '@angular/core/testing';

import { PokemonApi } from './pokemonapi';

describe('Pokemonapi', () => {
  let service: PokemonApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PokemonApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});


