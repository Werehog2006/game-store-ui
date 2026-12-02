import { Routes } from '@angular/router';
import { CatalogComponent } from './features/catalog/catalog.component';
import { GameDetailComponent } from './features/game-detail/game-detail.component';
import { AdminListComponent } from './features/admin-list/admin-list.component';
import { GameFormComponent } from './features/game-form/game-form.component';

export const routes: Routes = [
  { path: '', component: CatalogComponent },
  { path: 'games/:id', component: GameDetailComponent },
  { path: 'admin', component: AdminListComponent },
  { path: 'admin/new', component: GameFormComponent },
  { path: 'admin/edit/:id', component: GameFormComponent },
  { path: '**', redirectTo: '' }
];