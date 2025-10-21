import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { AbastecimentoPostosPage } from './abastecimento-postos.page';
import { AbastecimentoPostosRoutingModule } from './abastecimento-postos.routing';

@NgModule({
  imports: [IonicModule, AbastecimentoPostosRoutingModule],
  declarations: [AbastecimentoPostosPage]
})
export class AbastecimentoPostosPageModule {}
