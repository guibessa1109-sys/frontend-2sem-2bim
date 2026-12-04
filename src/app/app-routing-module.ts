import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { ListarProdutos } from './components/produtos/listar-produtos/listar-produtos';
import { CadastrarProduto } from './components/produtos/cadastrar-produto/cadastrar-produto';
import { AtualizarProduto } from './components/produtos/atualizar-produto/atualizar-produto';
import { Formulario } from './components/formulario/formulario';
import { Medias } from './components/medias/medias';

const routes: Routes = [
  {path: '', component:Home},
  {path: 'produtos', component:ListarProdutos},
  {path: 'produtos/cadastrar', component:CadastrarProduto},
  {path: 'produtos/atualizar/:id', component:AtualizarProduto},
  {path: 'formulario', component:Formulario},
  {path: 'medias-alunos', component:Medias}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
