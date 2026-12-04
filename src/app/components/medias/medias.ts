import { Component } from '@angular/core';

@Component({
  selector: 'app-medias',
  standalone: false,
  templateUrl: './medias.html',
  styleUrl: './medias.css',
})
export class Medias {
  nome: string = '';
  nota1: number = 0;
  nota2: number = 0;
  nota3: number = 0;
  media_final: number = 0;
  mencao: string = '';

  calcularMedia(): void 
  {
        console.log('Nome: ', this.nome);
        console.log('Notas: ', this.nota1, this.nota2, this.nota3);
        console.log('Média: ', this.media_final);
        console.log('Menção: ', this.mencao);
    this.media_final = this.nota1 + this.nota2 + this.nota3 / 3;
    while (this.nota1 <= 10 && this.nota1 >= 0 && this.nota2 <= 10 && this.nota3 >= 0 && this.nota3 <= 10 && this.nota3 >= 0)
      {
          if (this.media_final >= 7) {
            this.mencao = 'Aprovado';
            console.log('Menção: ', this.mencao);
          }
          else if (this.media_final < 7 && this.media_final >= 5) {
            this.mencao = 'Em recuperação';
            console.log('Menção: ', this.mencao);
          }
        else 
          {
            this.mencao = 'Reprovado';
            console.log('Menção: ', this.mencao);
          }
        
    }
    alert("DFigite notas válidas!!!")
  }

}
