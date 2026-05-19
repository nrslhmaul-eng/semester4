import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BadaSholatPage } from './bada-sholat.page';

const routes: Routes = [
  {
    path: '',
    component: BadaSholatPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BadaSholatPageRoutingModule {}
