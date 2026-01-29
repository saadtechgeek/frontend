import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  sales: number;
  target: number;
  avatar: string;
}

@Component({
  selector: 'app-sales-team',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sales-team.component.html',
  styleUrls: ['./sales-team.component.css']
})
export class SalesTeamComponent {
  teamMembers: TeamMember[] = [
    { id: 1, name: 'Sarah Johnson', role: 'Senior Sales Manager', sales: 45, target: 50, avatar: '👩‍💼' },
    { id: 2, name: 'Michael Chen', role: 'Sales Executive', sales: 38, target: 40, avatar: '👨‍💼' },
    { id: 3, name: 'Emily Davis', role: 'Account Manager', sales: 42, target: 45, avatar: '👩‍💻' },
    { id: 4, name: 'David Rodriguez', role: 'Sales Representative', sales: 27, target: 35, avatar: '👨‍💻' }
  ];

  getPerformancePercentage(sales: number, target: number): number {
    return Math.round((sales / target) * 100);
  }

  getPerformanceClass(percentage: number): string {
    if (percentage >= 90) return 'excellent';
    if (percentage >= 75) return 'good';
    if (percentage >= 60) return 'average';
    return 'below';
  }

  getTotalTarget(): number {
    return this.teamMembers.reduce((sum, m) => sum + m.target, 0);
  }

  getTotalSales(): number {
    return this.teamMembers.reduce((sum, m) => sum + m.sales, 0);
  }
}
