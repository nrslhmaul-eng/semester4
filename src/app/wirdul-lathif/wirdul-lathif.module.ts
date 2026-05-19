import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WirdulLathifPageRoutingModule } from './wirdul-lathif-routing.module';

import { WirdulLathifPage } from './wirdul-lathif.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WirdulLathifPageRoutingModule
  ],
  declarations: [WirdulLathifPage]
})
export class WirdulLathifPageModule {}
