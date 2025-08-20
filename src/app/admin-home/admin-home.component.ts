import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-home',
  templateUrl: './admin-home.component.html',
  styleUrls: ['./admin-home.component.css']
})
export class AdminHomeComponent {
  selectedEntity: string = 'Movie';

  onEntityChange(entity: string) {
    this.selectedEntity = entity;
  }
}