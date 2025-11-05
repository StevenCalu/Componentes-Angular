import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppButton } from './app-button/app-button';
import { AppInput } from './app-input/app-input';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [AppButton,AppInput,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  text: string = '';
  mostrar = false;

  mostrarTexto() {
    this.mostrar = true;
  }
}
