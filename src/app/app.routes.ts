import { Routes } from '@angular/router';
import { LoginComponent } from '../feautures/components/login/login.component';

export const routes: Routes = [
  { 
    path: 'login', 
    component: LoginComponent 
  },
  { 
    path: 'taches', 
    loadChildren: () => import('../feautures/components/Tache.routes').then(m => m.TacheRoutes)
  },
  { 
    path: '', 
    redirectTo: '/login', 
    pathMatch: 'full' 
  },
  { 
    path: '**', 
    redirectTo: '/login' 
  }
];