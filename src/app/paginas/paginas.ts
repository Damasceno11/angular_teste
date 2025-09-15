import { Component } from '@angular/core';
import { Language, TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-paginas',
  imports: [TranslateModule],
  templateUrl: './paginas.html',
  styleUrl: './paginas.css',
})
export class Paginas {
  // Construtor
  constructor(private translate: TranslateService) {
    // Obter o idioma do navegador
    const idiomaNavegador = navigator.language;

    // Definir o idioma da pagina
    translate.use(idiomaNavegador);
  }

  // Método para alterar o idioma
  alterarIdioma(idioma: Language) {
    this.translate.use(idioma);
  }
}
