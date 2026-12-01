import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <main style="max-width: 1000px; margin: auto; padding: 1rem;">
      <router-outlet />
    </main>
  `
})
export class AppComponent {}