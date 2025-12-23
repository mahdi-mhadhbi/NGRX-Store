import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TacheState } from './tache.state';

export const selectTaskState =
  createFeatureSelector<TacheState>('taches');

export const selectAllTasks =
  createSelector(selectTaskState, s => s.taches);

export const selectCompletedTasks =
  createSelector(selectAllTasks, tasks => tasks.filter(t => t.completed));

// export const selectPendingTasks =
//   createSelector(selectAllTasks, tasks => !t.completed);
