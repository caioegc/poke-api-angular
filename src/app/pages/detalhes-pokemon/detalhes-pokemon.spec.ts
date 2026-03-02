import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalhesPokemon } from './detalhes-pokemon';

describe('DetalhesPokemon', () => {
  let component: DetalhesPokemon;
  let fixture: ComponentFixture<DetalhesPokemon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalhesPokemon]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetalhesPokemon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
