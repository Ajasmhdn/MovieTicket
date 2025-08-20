import { Component } from '@angular/core';
import { AdminDataService } from '../../services/admin-data.service';
import { Movie } from '../../services/models';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-view-movie',
  templateUrl: './view-movie.component.html',
  styleUrls: ['./view-movie.component.css']
})
export class ViewMovieComponent {
  movies$: Observable<Movie[]>;

  constructor(private adminService: AdminDataService) {
    this.movies$ = this.adminService.getMovies();
  }
}