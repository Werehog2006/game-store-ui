import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Game } from '../models/game';

@Injectable({ providedIn: 'root' })
export class GameService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/api/games';

  getGames(search = '') {
    return this.http.get<Game[]>(this.baseUrl, { params: { search } });
  }

  getGame(id: number) {
    return this.http.get<Game>(`${this.baseUrl}/${id}`);
  }

  //phase 2 add ons
  createGame(game: Game) {
    return this.http.post<Game>(this.baseUrl, game);
  }

  updateGame(id: number, game: Game) {
    return this.http.put<Game>(`${this.baseUrl}/${id}`, game);
  }

  deleteGame(id: number) {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}