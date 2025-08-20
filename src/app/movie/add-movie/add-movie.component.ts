import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AdminDataService } from '../../services/admin-data.service';

@Component({
  selector: 'app-add-movie',
  templateUrl: './add-movie.component.html',
  styleUrls: ['./add-movie.component.css']
})
export class AddMovieComponent {
  movieForm = this.fb.group({
    title: ['', Validators.required],
    description: ['', [Validators.required, Validators.minLength(10)]],
    // other validators can be added here
  });

  constructor(private fb: FormBuilder, private adminService: AdminDataService) {}

  onSubmit() {
    if (this.movieForm.valid) {
      this.adminService.addMovie(this.movieForm.value);
      this.movieForm.reset();
    }
  }
}