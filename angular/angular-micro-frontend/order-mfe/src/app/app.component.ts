import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="order-app">
      <nav class="order-nav">
        <h2>📦 Order Module</h2>
        <div class="nav-links">
          <a routerLink="/order/list" routerLinkActive="active">Orders</a>
          <a routerLink="/order/tracking" routerLinkActive="active">Tracking</a>
        </div>
      </nav>
      <div class="order-content">
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  styles: [`
    .order-app {
      padding: 1rem;
    }
    .order-nav {
      background: #e74c3c;
      color: white;
      padding: 1rem;
      border-radius: 8px;
      margin-bottom: 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .order-nav h2 {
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
    .order-content {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
  `]
})
export class AppComponent {
  title = 'Order Microfrontend';
}
