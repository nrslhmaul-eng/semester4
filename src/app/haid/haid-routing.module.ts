import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HaidPage } from './haid.page';

const routes: Routes = [
  {
    path: '',
    component: HaidPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HaidPageRoutingModule {}
