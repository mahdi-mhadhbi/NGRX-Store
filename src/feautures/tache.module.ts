import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { tacheReducer } from './core/store/tache.reducer';

@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    StoreModule.forFeature('tache', tacheReducer)
  ],
  exports: [
  ]
})
export class TacheModule {}
