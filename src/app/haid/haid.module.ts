import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { HaidPageRoutingModule } from './haid-routing.module';

import { HaidPage } from './haid.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HaidPageRoutingModule
  ],
  declarations: [HaidPage]
})
export class HaidPageModule {}
