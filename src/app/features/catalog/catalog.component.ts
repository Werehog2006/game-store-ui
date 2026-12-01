import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { GameService } from '../../core/game.service';
import { Game } from '../../models/game';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [FormsModule, RouterLink, CurrencyPipe],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.scss'
})
export class CatalogComponent implements OnInit {
  private gameService = inject(GameService);

  games = signal<Game[]>([]);
  search = '';

  ngOnInit() {
    this.load();
  }

  load() {
    this.gameService.getGames(this.search).subscribe(data => this.games.set(data));
  }
}