import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { AbastecimentoProprioPesquisaPage } from './abastecimento-proprio-pesquisa.page';
import { AbastecimentoProprioPesquisaRoutingModule } from './abastecimento-proprio-pesquisa-routing.module';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    AbastecimentoProprioPesquisaRoutingModule
  ],
  declarations: [AbastecimentoProprioPesquisaPage]
})
export class AbastecimentoProprioPesquisaPageModule {}
