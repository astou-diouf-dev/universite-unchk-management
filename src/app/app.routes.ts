import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';

import { Etudiants } from './pages/etudiants/etudiants';
import { Formations } from './pages/formations/formations';
import { Utilisateurs } from './pages/utilisateurs/utilisateurs';
import { Enseignants } from './pages/enseignants/enseignants';
import { Communication } from './pages/communication/communication';
import { Administration } from './pages/administration/administration';
import { CourrierDepart } from './pages/courrier-depart/courrier-depart';
import { NoteService } from './pages/note-service/note-service';
import { Circulaire } from './pages/circulaire/circulaire';
import { Partenaires } from './pages/partenaires/partenaires';
import { Stages } from './pages/stages/stages';
import { Insertions } from './pages/insertions/insertions';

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
  path: 'communication',
  component: Communication
},
{
  path: 'administration',
  component: Administration
},
{
  path: 'courrier-depart',
  component: CourrierDepart
},
{
  path: 'note-service',
  component: NoteService
},
{
  path: 'circulaire',
  component: Circulaire
},
{
  path: 'partenaires',
  component: Partenaires
},
{
  path: 'stages',
  component: Stages
},
{
  path: 'insertions',
  component: Insertions
},
  {
    path: '**',
    redirectTo: ''
  },

];