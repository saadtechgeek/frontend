import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="sales-app">
      <nav class="sales-nav">
        <h2>Sales Module</h2>
        <div class="nav-links">
          <a routerLink="/sales/dashboard" routerLinkActive="active">Dashboard</a>
          <a routerLink="/sales/reports" routerLinkActive="active">Reports</a>
          <a routerLink="/sales/team" routerLinkActive="active">Team</a>
        </div>
      </nav>
      <div class="sales-content">
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  styles: [`
    .sales-app {
      padding: 1rem;
    }
    .sales-nav {
      background: #3498db;
      color: white;
      padding: 1rem;
      border-radius: 8px;
      margin-bottom: 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .sales-nav h2 {
      margin: 0;
    }
    .nav-links {
      display: flex;
      gap: 1rem;
    }
    .nav-links a {
      color: white;
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      transition: background 0.3s;
    }
    .nav-links a:hover {
      background: rgba(255, 255, 255, 0.2);
    }
    .nav-links a.active {
      background: rgba(255, 255, 255, 0.3);
      font-weight: 600;
    }
    .sales-content {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
  `]
})
export class AppComponent {
  title = 'Sales Microfrontend';
}
