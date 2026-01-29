import { Routes } from '@angular/router';
import { SalesDashboardComponent } from './sales-dashboard/sales-dashboard.component';
import { SalesReportComponent } from './sales-report/sales-report.component';
import { SalesTeamComponent } from './sales-team/sales-team.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: SalesDashboardComponent
  },
  {
    path: 'reports',
    component: SalesReportComponent
  },
  {
    path: 'team',
    component: SalesTeamComponent
  }
];
