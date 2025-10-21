
import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { OsHomePage } from './os-home.page';
import { OsHomeRoutingModule } from './os-home.routing';

@NgModule({
  imports: [IonicModule, OsHomeRoutingModule],
  declarations: [OsHomePage]
})
export class OsHomePageModule {}
