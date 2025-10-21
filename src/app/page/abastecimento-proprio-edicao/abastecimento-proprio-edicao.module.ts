import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AbastecimentoProprioEdicaoPage } from './abastecimento-proprio-edicao.page';
import { AbastecimentoProprioEdicaoRoutingModule } from './abastecimento-proprio-edicao-routing.module';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    FormsModule,
    ReactiveFormsModule,
    AbastecimentoProprioEdicaoRoutingModule
  ],
  declarations: [AbastecimentoProprioEdicaoPage]
})
export class AbastecimentoProprioEdicaoPageModule {}
