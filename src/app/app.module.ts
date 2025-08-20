import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AdminHomeComponent } from './admin-home/admin-home.component';
import { NavbarComponent } from './navbar/navbar.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { AddMovieComponent } from './movie/add-movie/add-movie.component';
import { ViewMovieComponent } from './movie/view-movie/view-movie.component';
import { UpdateMovieComponent } from './movie/update-movie/update-movie.component';
import { DeleteMovieComponent } from './movie/delete-movie/delete-movie.component';
// Import other components for theater, screen, and showtime as needed

@NgModule({
  declarations: [
    AppComponent,
    AdminHomeComponent,
    NavbarComponent,
    SidebarComponent,
    AddMovieComponent,
    ViewMovieComponent,
    UpdateMovieComponent,
    DeleteMovieComponent,
    // Register other components here...
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }