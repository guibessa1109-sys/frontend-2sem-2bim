import { Component, inject } from '@angular/core';
import { IProduto } from '../../model/IProduto.model';
import { Produtos } from '../../../services/produtos';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastrar-produto',
  standalone: false,
  templateUrl: './cadastrar-produto.html',
  styleUrl: './cadastrar-produto.css',
})
export class CadastrarProduto {
  private produtosService = inject(Produtos);
  private router = inject(Router);

  produto: IProduto = {
    nome: '',
    validade: new Date(),
    precoProduto: 0,
  };

  salvarProduto(): void {
    if (this.produto.nome.trim() === '') {
      this.produtosService.exibirMensagem(
        'Atenção',
        'Preencha o nome do produto.',
        'toast-warning'
      );
      return;
    }

    // O input type="date" vem como string; converte para Date se necessário
    const validade =
      this.produto.validade instanceof Date
        ? this.produto.validade
        : new Date(this.produto.validade);

    if (!validade || isNaN(validade.getTime())) {
      this.produtosService.exibirMensagem(
        'Atenção',
        'Preencha a validade do produto corretamente.',
        'toast-warning'
      );
      return;
    }

    if (this.produto.precoProduto === null || this.produto.precoProduto < 0) {
      this.produtosService.exibirMensagem(
        'Atenção',
        'Informe um preço válido para o produto.',
        'toast-warning'
      );
      return;
    }

    // Garante que a validade seja um Date antes de enviar ao backend
    this.produto.validade = validade;

    this.produtosService.cadastrar(this.produto).subscribe((retorno) => {
      this.produto = retorno;
      this.produtosService.exibirMensagem(
        'Sistema',
        `${this.produto.nome} foi cadastrado com sucesso.`,
        'toast-success'
      );
      this.router.navigate(['/produtos']);
    });
  }
}