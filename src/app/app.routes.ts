import { Routes } from '@angular/router';
import { CatalogComponent } from './features/catalog/catalog.component';
import { GameDetailComponent } from './features/game-detail/game-detail.component';

export const routes: Routes = [
  { path: '', component: CatalogComponent },
  { path: 'games/:id', component: GameDetailComponent },
  { path: '**', redirectTo: '' }
];