import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';

import { Etudiants } from './pages/etudiants/etudiants';
import { Formations } from './pages/formations/formations';
import { Utilisateurs } from './pages/utilisateurs/utilisateurs';
import { Enseignants } from './pages/enseignants/enseignants';

export const routes: Routes = [

  {
    path: '',
    component: Login
  },

  {
    path: 'dashboard',
    component: Dashboard
  },

  {
    path: 'etudiants',
    component: Etudiants
  },

  {
    path: 'formations',
    component: Formations
  },

  {
    path: 'utilisateurs',
    component: Utilisateurs
  },

  {
    path: 'enseignants',
    component: Enseignants
  },

  {
    path: '**',
    redirectTo: ''
  }

];