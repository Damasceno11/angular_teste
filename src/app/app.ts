import { Component, signal } from '@angular/core';
import { Paginas } from './paginas/paginas';

@Component({
  selector: 'app-root',
  imports: [Paginas],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('internacionalizacao');
}
