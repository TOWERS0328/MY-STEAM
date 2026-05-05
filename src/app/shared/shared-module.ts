import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';


import { CardComponent } from './components/card/card.component';

 import { InputComponent } from './components/input/input.component';
import { GameDetailComponent } from './components/game-detail/game-detail.component';

@NgModule({
  declarations: [
    CardComponent,
     InputComponent,
     GameDetailComponent
  ],
  imports: [
    CommonModule,
    IonicModule,
  ],
  exports: [
    CardComponent,
     InputComponent,
    CommonModule,
    IonicModule,
    GameDetailComponent
  ]
})
export class SharedModule { }
AnimationTimeline
