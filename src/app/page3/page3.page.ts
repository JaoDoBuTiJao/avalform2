import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-page3',
  templateUrl: './page3.page.html',
  styleUrls: ['./page3.page.scss'],
  standalone: true,
  imports: [
     RouterLink,CommonModule, FormsModule, IonicModule],

})
export class Page3Page implements OnInit {
  cep: string = '';
  dados: any = null;
  errorMessage: string = '';

  constructor() {}

  ngOnInit() {}

resetResponse() {
    this.dados = null;
    this.errorMessage = '';
  }

  async consultarCep() {
    this.resetResponse();
  
    if (!this.cep) {
      this.errorMessage = 'Por favor, digite um CEP válido.';
      return;
    }
  
    try {
      const response = await fetch(`https://viacep.com.br/ws/${this.cep}/json/`);
      if (!response.ok) {
        throw new Error('CEP não encontrado.');
      }
      this.dados = await response.json();
    } catch (error: any) {
      this.errorMessage = error instanceof Error ? error.message : 'Erro desconhecido.';
    }
  }
}
