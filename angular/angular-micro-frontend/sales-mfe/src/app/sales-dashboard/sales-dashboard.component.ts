import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SalesMetric {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
}

@Component({
  selector: 'app-sales-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sales-dashboard.component.html',
  styleUrls: ['./sales-dashboard.component.css']
})
export class SalesDashboardComponent {
  metrics: SalesMetric[] = [
    { title: 'Total Revenue', value: '$1,245,890', change: '+12.5%', isPositive: true },
    { title: 'New Customers', value: '2,345', change: '+8.2%', isPositive: true },
    { title: 'Conversion Rate', value: '24.8%', change: '-2.1%', isPositive: false },
    { title: 'Avg. Deal Size', value: '$4,521', change: '+5.7%', isPositive: true }
  ];

  recentSales = [
    { id: 'S-1001', customer: 'Acme Corp', amount: '$12,500', date: '2026-01-28', status: 'Completed' },
    { id: 'S-1002', customer: 'Tech Solutions', amount: '$8,900', date: '2026-01-27', status: 'Pending' },
    { id: 'S-1003', customer: 'Global Industries', amount: '$23,400', date: '2026-01-26', status: 'Completed' },
    { id: 'S-1004', customer: 'Startup Inc', amount: '$5,600', date: '2026-01-25', status: 'Completed' }
  ];
}
