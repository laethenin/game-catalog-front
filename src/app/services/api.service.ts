import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Game } from '../models/game.model';
import { RatingStats } from '../models/rating-stats.model';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})

export class ApiService {
  private readonly apiUrl = environment.apiUrl;
  private httpClient = inject(HttpClient);

  getTopGames(): Observable<Game[]> {
    return this.httpClient.get<Game[]>(`${this.apiUrl}/top`);
  }

  getRecentGames(): Observable<Game[]> {
    return this.httpClient.get<Game[]>(`${this.apiUrl}/recent`);
  }

  getRatingStats(): Observable<RatingStats[]> {
    return this.httpClient.get<RatingStats[]>(`${this.apiUrl}/ratings`);
  }
}
