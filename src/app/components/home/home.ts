import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  nomeProduto:string = "Curso de Angular";
  //anuncio:string = "O "+this.nomeProduto+" está em promoção";
  anuncio:string = `O ${this.nomeProduto} está em promoção`
  idProduto: number = 3;
  precoProduto: number = 2.59;
  promocao: boolean = true;
  dataValidade: string = '2026-11-11';
  foto: string = "img/crud.png";

  testeVariaveis(): void {
    console.log("Nome do Produto: ", this.nomeProduto);
    console.log("Anuncio: ", this.anuncio);
    console.log("ID: ", this.idProduto);
    console.log("Preço: ", this.precoProduto);
    console.log("Promoção: ", this.promocao);


  }

  

}
