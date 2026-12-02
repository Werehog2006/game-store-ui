import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <app-navbar />
    <main style="max-width: 1000px; margin: auto; padding: 1rem;">
      <router-outlet />
    </main>
  `
})
export class AppComponent {}