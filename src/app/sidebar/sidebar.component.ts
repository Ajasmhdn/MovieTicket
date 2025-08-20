import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @Input() entity: string = '';

  // Mock ID for demonstration purposes
  mockId: number = 1; // Replace with actual logic in a real application
}