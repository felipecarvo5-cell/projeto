import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AbastecimentoPostosPage } from './abastecimento-postos.page';

const routes: Routes = [{ path: '', component: AbastecimentoPostosPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AbastecimentoPostosRoutingModule {}
