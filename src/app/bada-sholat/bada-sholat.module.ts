import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BadaSholatPageRoutingModule } from './bada-sholat-routing.module';

import { BadaSholatPage } from './bada-sholat.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BadaSholatPageRoutingModule
  ],
  declarations: [BadaSholatPage]
})
export class BadaSholatPageModule {}
