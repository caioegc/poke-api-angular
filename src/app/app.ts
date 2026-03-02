import { Header } from './components/header/header';
import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router'; 
import { Footer } from './components/footer/footer';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet ,Footer, Header], 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('pokemon-angular');
}