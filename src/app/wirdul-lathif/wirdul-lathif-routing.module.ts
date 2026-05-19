import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WirdulLathifPage } from './wirdul-lathif.page';

const routes: Routes = [
  {
    path: '',
    component: WirdulLathifPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WirdulLathifPageRoutingModule {}
