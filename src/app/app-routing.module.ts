import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AdminHomeComponent } from './admin-home/admin-home.component';
import { AddMovieComponent } from './movie/add-movie/add-movie.component';
import { ViewMovieComponent } from './movie/view-movie/view-movie.component';
import { UpdateMovieComponent } from './movie/update-movie/update-movie.component';
import { DeleteMovieComponent } from './movie/delete-movie/delete-movie.component';
// Import similar components for Theater, Screen, and ShowTime

const routes: Routes = [
  { path: '', redirectTo: '/admin/movie/view', pathMatch: 'full' },
  { path: 'admin/:entity', component: AdminHomeComponent, children: [
      { path: 'view', component: ViewMovieComponent },          // replace with the correct component per entity
      { path: 'add', component: AddMovieComponent },
      { path: 'update/:id', component: UpdateMovieComponent },
      { path: 'delete/:id', component: DeleteMovieComponent },
    ]
  }
  // Add routes for Theater, Screen, and ShowTime entities
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }