import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  entities = ['Movie', 'Theater', 'Screen', 'ShowTime'];
  selectedEntity = this.entities[0];
  @Output() entityChange = new EventEmitter<string>();

  selectEntity(entity: string) {
    this.selectedEntity = entity;
    this.entityChange.emit(entity);
  }
}