import { Component } from '@angular/core';

@Component({
  selector: 'app-botao',
  standalone: true,
  template: `
    <button (click)="contar()">
      Cliquei {{ contador }} vez(es)
    </button>
  `,
  styles: [`
    button {
      padding: 10px 20px;
      font-size: 16px;
      background-color: #6a1b9a;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
    }
    button:hover {
      background-color: #8e24aa;
    }
  `]
})
export class BotaoComponent {
  contador = 0;

  contar() {
    this.contador++;
  }
}