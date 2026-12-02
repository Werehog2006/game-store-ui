import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav>
      <strong>Game Store</strong>
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Catalog</a>
      <a routerLink="/admin" routerLinkActive="active">Admin</a>
    </nav>
  `,
  styles: [`
    nav { display: flex; gap: 1.5rem; align-items: center; padding: 1rem; background: #222; color: white; }
    a { color: #bbb; text-decoration: none; }
    a.active { color: white; font-weight: bold; }
  `]
})
export class NavbarComponent {}