import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TasbihPageRoutingModule } from './tasbih-routing.module';

import { TasbihPage } from './tasbih.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TasbihPageRoutingModule
  ],
  declarations: [TasbihPage]
})
export class TasbihPageModule {}
