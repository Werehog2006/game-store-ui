import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { GameService } from '../../core/game.service';
import { Game } from '../../models/game';

@Component({
  selector: 'app-game-detail',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './game-detail.component.html',
  styleUrl: './game-detail.component.scss'
})
export class GameDetailComponent implements OnInit {
  @Input() id!: string;
  private gameService = inject(GameService);
  game = signal<Game | null>(null);

  ngOnInit() {
    this.gameService.getGame(Number(this.id)).subscribe(g => this.game.set(g));
  }
}