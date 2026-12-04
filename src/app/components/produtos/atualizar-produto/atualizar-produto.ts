import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Produtos } from '../../../services/produtos';
import { ActivatedRoute, Router } from '@angular/router';
import { IProduto } from '../../model/IProduto.model';

@Component({
  selector: 'app-atualizar-produto',
  standalone: false,
  templateUrl: './atualizar-produto.html',
  styleUrl: './atualizar-produto.css',
})
export class AtualizarProduto implements OnInit {
  produto: IProduto = {
    nome: '',
    validade: new Date(),
    precoProduto: 0
  };

  private produtosService = inject(Produtos);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private cd = inject(ChangeDetectorRef);

  ngOnInit(): void {
    const id = this.activatedRoute.snapshot.paramMap.get('id') ?? '';
    this.produtosService.buscarPorId(id).subscribe((retorno) => {
      this.produto = retorno;
      this.cd.detectChanges();
    });
  }

  salvarProduto(): void {
    if (!this.produto.id) {
      this.produtosService.exibirMensagem(
        'Erro',
        'Não foi possível identificar o produto para atualização.',
        'toast-error'
      );
      return;
    }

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

    // Garante que o preço seja um número válido
    const preco = Number(this.produto.precoProduto);
    if (isNaN(preco) || preco < 0) {
      this.produtosService.exibirMensagem(
        'Atenção',
        'Informe um preço válido para o produto.',
        'toast-warning'
      );
      return;
    }

    // Garante que a validade seja um Date e o preço seja number antes de enviar
    this.produto.validade = validade;
    this.produto.precoProduto = preco;

    this.produtosService.atualizar(this.produto).subscribe({
      next: (retorno) => {
        this.produto = retorno;
        this.produtosService.exibirMensagem(
          'Sistema',
          `${this.produto.nome} foi atualizado com sucesso.`,
          'toast-success'
        );
        this.router.navigate(['/produtos']);
      },
      error: (erro) => {
        console.error('Erro ao atualizar produto:', erro);
        this.produtosService.exibirMensagem(
          'Erro',
          'Não foi possível atualizar o produto. Verifique se o backend está rodando na porta 3000.',
          'toast-error'
        );
      },
    });
  }
}
