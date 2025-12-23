import { Tache } from "../models/Tache.model";

export interface TacheState {
  taches: Tache[];
}

export const initialTacheState: TacheState = {
  taches: []
};