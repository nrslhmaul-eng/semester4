import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RotibulHadadPage } from './rotibul-hadad.page';

const routes: Routes = [
  {
    path: '',
    component: RotibulHadadPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RotibulHadadPageRoutingModule {}
