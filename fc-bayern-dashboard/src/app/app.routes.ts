import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { TeamComponent } from './pages/team/team.component';
import { MatchesComponent } from './pages/matches/matches.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'team', component: TeamComponent },
  { path: 'matches', component: MatchesComponent },
  { path: '**', redirectTo: '' }
];