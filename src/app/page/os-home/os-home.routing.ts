
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OsHomePage } from './os-home.page';

const routes: Routes = [{ path: '', component: OsHomePage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OsHomeRoutingModule {}
