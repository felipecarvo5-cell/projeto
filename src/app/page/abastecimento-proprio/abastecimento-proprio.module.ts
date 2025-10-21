import { NgModule } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';           // <-- IMPORTANTE
import { AbastecimentoProprioPage } from './abastecimento-proprio.page';
import { AbastecimentoProprioRoutingModule } from './abastecimento-proprio.routing';

@NgModule({
  imports: [
    CommonModule,                                        // <-- AQUI
    IonicModule,
    FormsModule,
    ReactiveFormsModule,
    AbastecimentoProprioRoutingModule
  ],
  declarations: [AbastecimentoProprioPage]
})
export class AbastecimentoProprioPageModule {}
