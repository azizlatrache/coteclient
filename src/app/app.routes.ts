import { Routes } from '@angular/router';
import { ListConference } from './pages/home/home';
import { ConferenceDetails } from './pages/conference-details/conference-details';

export const routes: Routes = [
  { path: 'home', component: ListConference, title: 'Accueil | ConfHub' },
  { path: 'list-conference', component: ListConference, title: 'Liste des conférences | ConfHub' },
  { path: 'conference/:id', component: ConferenceDetails, title: 'Détail de la conférence | ConfHub' },
  { path: '', pathMatch: 'full', redirectTo: 'list-conference' },
  { path: '**', redirectTo: 'list-conference' },
];
