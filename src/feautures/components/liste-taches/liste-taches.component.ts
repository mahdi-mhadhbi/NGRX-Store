import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { Tache } from '../../core/models/Tache.model';
import { Store } from '@ngrx/store';
import { selectAllTasks } from '../../core/store/tache.selectors';
import { clearTaches, deleteTache, toggleTacheCompletion, updateTache } from '../../core/store/tache.actions';
import { AjoutTacheComponent } from '../ajout-tache/ajout-tache.component';
import { Router } from '@angular/router';
import { AuthService } from '../../core/service/AuthService';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-liste-taches',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    AjoutTacheComponent
  ],
  templateUrl: './liste-taches.component.html',
  styleUrls: ['./liste-taches.component.css']
})
export class ListeTachesComponent {
  taches$: Observable<Tache[]>;
  editingId: number | null = null;
  editedTitle: string = '';
  editedDescription: string = '';
  
  private store: Store = inject(Store);
  public authService: AuthService = inject(AuthService);
  private router: Router = inject(Router);

  constructor() {
    this.taches$ = this.store.select(selectAllTasks);
  }

 supprimerTache(id: number) {
    if (confirm('Supprimer cette tâche ?')) {
      this.store.dispatch(deleteTache({ id }));
    }
  }


   demarrerModification(tache: Tache) {
    this.editingId = tache.id;
    this.editedTitle = tache.title;
    this.editedDescription = tache.description;
  }

  
  Modification(tache: Tache) {
        const tacheModifiee = {
      ...tache,
      title: this.editedTitle,
      description: this.editedDescription
    };
    
    this.store.dispatch(updateTache({ tache: tacheModifiee }));
  }

  



  formatDate(date: string | Date): string {
    if (!date) return 'Non définie';   
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  toggleCompletion(id: number) {
    this.store.dispatch(toggleTacheCompletion({ id }));
  }

  deleteTask(id: number) {  
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      this.store.dispatch(deleteTache({ id }));
    }
  }

  logout() {
    if (confirm('Déconnexion ? Toutes les tâches seront effacées.')) {
      this.store.dispatch(clearTaches());
      this.authService.logout();
      this.router.navigate(['/login']);
    }
  }
}