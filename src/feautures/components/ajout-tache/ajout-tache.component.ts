import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- AJOUTER CE IMPORT
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Tache } from '../../core/models/Tache.model';
import { addTache } from '../../core/store/tache.actions';

@Component({
  selector: 'app-ajout-tache',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './ajout-tache.component.html',
  styleUrls: ['./ajout-tache.component.css']
})
export class AjoutTacheComponent {
  taskForm: FormGroup;
  
  private store = inject(Store);
  private fb = inject(FormBuilder);

  constructor() {
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      priorite: [3, [Validators.required, Validators.min(1), Validators.max(5)]],
      dueDate: ['', Validators.required]
    });
  }

  submit() {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }
    
    const tache: Tache = {
      id: Date.now(),
      title: this.taskForm.value.title,
      description: this.taskForm.value.description,
      priorite: this.taskForm.value.priorite,
      dueDate: this.taskForm.value.dueDate,
      completed: false,
    };

    this.store.dispatch(addTache({ tache }));

  }
}