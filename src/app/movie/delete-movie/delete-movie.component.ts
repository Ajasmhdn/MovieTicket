import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminDataService } from '../../services/admin-data.service';

@Component({
  selector: 'app-delete-movie',
  templateUrl: './delete-movie.component.html'
})
export class DeleteMovieComponent {
  movieId: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private adminService: AdminDataService
  ) {
    this.movieId = +this.route.snapshot.paramMap.get('id');
  }

  onDelete() {
    // Logic to delete the movie using the adminService
    this.adminService.deleteMovie(this.movieId);
    this.router.navigate(['/admin/movie/view']);
  }
}