import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { AdminDataService } from '../../services/admin-data.service';
import { Movie } from '../../services/models';

@Component({
  selector: 'app-update-movie',
  templateUrl: './update-movie.component.html'
})
export class UpdateMovieComponent implements OnInit {
  movieForm = this.fb.group({
    title: ['', Validators.required],
    description: ['', [Validators.required, Validators.minLength(10)]],
    // other fields as necessary
  });

  movieId: number;

  constructor(
    private fb: FormBuilder,
    private adminService: AdminDataService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.movieId = +this.route.snapshot.paramMap.get('id');
    this.adminService.getMovies().subscribe(movies => {
      const movie = movies.find(m => m.id === this.movieId);
      if (movie) {
        this.movieForm.patchValue(movie);
      }
    });
  }

  onSubmit() {
    if (this.movieForm.valid) {
      const updatedMovie: Movie = { id: this.movieId, ...this.movieForm.value };
      // Update logic here, e.g., call a service method to update the movie
      this.router.navigate(['/admin/movie/view']);
    }
  }
}