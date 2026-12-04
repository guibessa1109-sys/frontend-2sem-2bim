import { Component } from '@angular/core';

const dados_iniciais = {
  nome: 'Enzo',
  sobrenome: 'e Guilherme',
  idade: 16,
  curso: 'Desenvolvimento de Sistemas',
  email: 'email@gmail.com',
  cidade: 'São Paulo',
};

@Component({
  selector: 'app-formulario',
  standalone: false,
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})

export class Formulario {
  nome: string = dados_iniciais.nome;
  sobrenome: string = dados_iniciais.sobrenome;
  idade: number = dados_iniciais.idade;
  curso: string = dados_iniciais.curso;
  email: string = dados_iniciais.email;
  cidade: string = dados_iniciais.cidade;

  salvarForm(): void {
    console.log('Nome: ', this.nome);
    console.log('Idade: ', this.idade);
    console.log('Curso: ', this.curso);
    console.log('Email: ', this.email);
    console.log('Cidade: ', this.cidade);
    alert("Salvo com sucesso!!!")
  };

  restaurarDados(): void {
    this.nome = dados_iniciais.nome;
    this.sobrenome = dados_iniciais.sobrenome;
    this.idade = dados_iniciais.idade;
    this.curso = dados_iniciais.curso;
    this.email = dados_iniciais.email;
    this.cidade = dados_iniciais.cidade;
    alert('Dados restaurados com sucesso!!!');
  }
}
