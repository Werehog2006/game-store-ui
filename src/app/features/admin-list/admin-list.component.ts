import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { GameService } from '../../core/game.service';
import { Game } from '../../models/game';

@Component({
  selector: 'app-admin-list',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  template: `
    <h1>Manage Games</h1>
    <a routerLink="/admin/new" class="btn">+ Add game</a>

    <table>
      <thead>
        <tr><th>Title</th><th>Platform</th><th>Genre</th><th>Price</th><th>Stock</th><th></th></tr>
      </thead>
      <tbody>
        @for (game of games(); track game.id) {
          <tr>
            <td>{{ game.title }}</td>
            <td>{{ game.platform }}</td>
            <td>{{ game.genre }}</td>
            <td>{{ game.price | currency }}</td>
            <td>{{ game.stock }}</td>
            <td>
              <a [routerLink]="['/admin/edit', game.id]">Edit</a>
              <button (click)="remove(game)">Delete</button>
            </td>
          </tr>
        } @empty {
          <tr><td colspan="6">No games yet.</td></tr>
        }
      </tbody>
    </table>
  `,
  styles: [`
    table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
    th, td { text-align: left; padding: 0.5rem; border-bottom: 1px solid #ddd; }
    .btn { display: inline-block; padding: 0.4rem 0.8rem; background: #2563eb; color: white; border-radius: 4px; text-decoration: none; }
    button { margin-left: 0.5rem; color: #b91c1c; cursor: pointer; }
  `]
})
export class AdminListComponent implements OnInit {
  private gameService = inject(GameService);
  games = signal<Game[]>([]);

  ngOnInit() {
    this.load();
  }

  load() {
    this.gameService.getGames().subscribe(data => this.games.set(data));
  }

  remove(game: Game) {
    if (!confirm(`Delete "${game.title}"?`)) return;
    this.gameService.deleteGame(game.id!).subscribe(() => this.load());
  }
}