import { Component, Input, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { GameService } from '../../core/game.service';
import { Game } from '../../models/game';

@Component({
  selector: 'app-game-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './game-form.component.html',
  styleUrl: './game-form.component.scss'
})
export class GameFormComponent implements OnInit {
  @Input() id?: string;

  private fb = inject(FormBuilder);
  private gameService = inject(GameService);
  private router = inject(Router);

  error = signal('');

  form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    description: [''],
    price: [0, [Validators.required, Validators.min(0)]],
    platform: ['', Validators.required],
    genre: ['', Validators.required],
    stock: [0, [Validators.required, Validators.min(0)]],
    imageUrl: ['']
  });

  get f() {
    return this.form.controls;
  }

  ngOnInit() {
    if (this.id) {
      this.gameService.getGame(Number(this.id)).subscribe(game => this.form.patchValue(game));
    }
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const game: Game = this.form.getRawValue();
    const request = this.id
      ? this.gameService.updateGame(Number(this.id), game)
      : this.gameService.createGame(game);

    request.subscribe({
      next: () => this.router.navigate(['/admin']),
      error: () => this.error.set('Could not save the game. Check the values and try again.')
    });
  }
}