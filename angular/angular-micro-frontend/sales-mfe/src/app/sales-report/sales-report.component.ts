import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sales-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sales-report.component.html',
  styleUrls: ['./sales-report.component.css']
})
export class SalesReportComponent {
  reportPeriods = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'];
  selectedPeriod = 'Monthly';

  reportData = {
    totalSales: 152,
    totalRevenue: '$1,245,890',
    averageOrderValue: '$8,196',
    topProduct: 'Enterprise Plan',
    topRegion: 'North America'
  };

  regionalData = [
    { region: 'North America', sales: 45, revenue: '$456,789', percentage: 36.7 },
    { region: 'Europe', sales: 38, revenue: '$389,234', percentage: 31.2 },
    { region: 'Asia Pacific', sales: 42, revenue: '$278,456', percentage: 22.4 },
    { region: 'Latin America', sales: 27, revenue: '$121,411', percentage: 9.7 }
  ];
}
