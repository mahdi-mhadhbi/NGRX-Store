import { createAction, props } from '@ngrx/store';
import { Tache } from '../models/Tache.model';

export const addTache = createAction(
  '[Tache] Add',
  props<{ tache: Tache }>()
);

export const updateTache = createAction(
  '[Tache] Update',
  props<{ tache: Tache }>()
);

export const deleteTache = createAction(
  '[Tache] Delete',
  props<{ id: number }>()
);

export const toggleTacheCompletion = createAction(
  '[Tache] Toggle Completion',
  props<{ id: number }>()
);

export const clearTaches = createAction('[Tache] Clear');