import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Game } from '../../models/game.model';
import { RatingStats } from '../../models/rating-stats.model';
import { forkJoin } from 'rxjs';


@Component({
  selector: 'app-dashboard',
  imports: [
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})

export class Dashboard implements OnInit {

  topGames: Game[] = [];
  recentGames: Game[] = [];
  ratingStats: RatingStats[] = [];

  loading = true;
  error = false;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    forkJoin({
      top: this.api.getTopGames(),
      recent: this.api.getRecentGames(),
      stats: this.api.getRatingStats()
    }).subscribe({
      next: (data) => {
        console.log('Top:', data.top);
        console.log('Recent:', data.recent);
        console.log('Stats:', data.stats);

        this.topGames = data.top;
        this.recentGames = data.recent;
        this.ratingStats = data.stats;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }
}
