import { Routes } from '@angular/router';
import { OrderListComponent } from './order-list/order-list.component';
import { OrderDetailsComponent } from './order-details/order-details.component';
import { OrderTrackingComponent } from './order-tracking/order-tracking.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'list',
    pathMatch: 'full'
  },
  {
    path: 'list',
    component: OrderListComponent
  },
  {
    path: 'details/:id',
    component: OrderDetailsComponent
  },
  {
    path: 'tracking',
    component: OrderTrackingComponent
  }
];
