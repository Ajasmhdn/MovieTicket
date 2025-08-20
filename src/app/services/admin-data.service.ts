import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Movie, Theater, Screen, ShowTime } from './models';

@Injectable({ providedIn: 'root' })
export class AdminDataService {
  private movies = new BehaviorSubject<Movie[]>([]);
  private theaters = new BehaviorSubject<Theater[]>([]);
  private screens = new BehaviorSubject<Screen[]>([]);
  private showTimes = new BehaviorSubject<ShowTime[]>([]);

  getMovies() { return this.movies.asObservable(); }
  addMovie(movie: Movie) {
    this.movies.next([...this.movies.value, movie]);
  }
  getTheaters() { return this.theaters.asObservable(); }
  addTheater(theater: Theater) {
    this.theaters.next([...this.theaters.value, theater]);
  }
  getScreens() { return this.screens.asObservable(); }
  addScreen(screen: Screen) {
    this.screens.next([...this.screens.value, screen]);
  }
  getShowTimes() { return this.showTimes.asObservable(); }
  addShowTime(showTime: ShowTime) {
    this.showTimes.next([...this.showTimes.value, showTime]);
  }
  // Add similar CRUD methods for update and delete for each entity...
}