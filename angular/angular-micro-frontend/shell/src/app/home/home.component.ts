import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  features = [
    {
      title: 'Sales Module',
      description: 'Manage your sales operations, view reports, and track performance.',
      icon: '💰',
      route: '/sales',
      color: '#3498db'
    },
    {
      title: 'Order Module',
      description: 'Process orders, manage inventory, and track shipments.',
      icon: '📦',
      route: '/order',
      color: '#e74c3c'
    }
  ];
}
