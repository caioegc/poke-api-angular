import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { DetalhesPokemon } from './pages/detalhes-pokemon/detalhes-pokemon';
import { Contato } from './pages/contato/contato';
import { Sobre } from './pages/sobre/sobre';

export const routes: Routes = [
    { path: '', component: Home }, 
    { path: 'pokemon/:name', component: DetalhesPokemon }, 
    { path: 'contato', component: Contato },
    { path: 'sobre', component: Sobre }
];