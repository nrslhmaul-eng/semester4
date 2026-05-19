import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RotibulHadadPageRoutingModule } from './rotibul-hadad-routing.module';

import { RotibulHadadPage } from './rotibul-hadad.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RotibulHadadPageRoutingModule
  ],
  declarations: [RotibulHadadPage]
})
export class RotibulHadadPageModule {}
