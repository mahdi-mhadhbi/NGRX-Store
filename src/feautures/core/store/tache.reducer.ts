import { createReducer, on } from "@ngrx/store";
import { initialTacheState } from "./tache.state";
import * as TaskActions from './tache.actions';

export const tacheReducer = createReducer(
  initialTacheState,

  on(TaskActions.addTache, (state, { tache }) => ({
    ...state,
    taches: [...state.taches, tache]
  })),

  on(TaskActions.updateTache, (state, { tache }) => ({
    ...state,
    taches: state.taches.map(t => t.id === tache.id ? tache : t)
  })),
  on(TaskActions.deleteTache, (state, { id }) => ({
    ...state,
    taches: state.taches.filter(t => t.id !== id)
  })),

  on(TaskActions.toggleTacheCompletion, (state, { id }) => ({
    ...state,
    taches: state.taches.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    )
  })),

  on(TaskActions.clearTaches, () => initialTacheState)
);