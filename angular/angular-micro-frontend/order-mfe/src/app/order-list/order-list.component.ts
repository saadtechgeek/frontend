import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Order {
  id: string;
  customer: string;
  product: string;
  quantity: number;
  amount: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
}

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.css']
})
export class OrderListComponent {
  orders: Order[] = [
    { id: 'ORD-1001', customer: 'John Smith', product: 'Laptop Pro 15"', quantity: 1, amount: '$1,299', status: 'Delivered', date: '2026-01-25' },
    { id: 'ORD-1002', customer: 'Sarah Johnson', product: 'Wireless Mouse', quantity: 3, amount: '$89', status: 'Shipped', date: '2026-01-26' },
    { id: 'ORD-1003', customer: 'Mike Brown', product: 'USB-C Hub', quantity: 2, amount: '$158', status: 'Processing', date: '2026-01-27' },
    { id: 'ORD-1004', customer: 'Emily Davis', product: '4K Monitor 27"', quantity: 1, amount: '$449', status: 'Shipped', date: '2026-01-27' },
    { id: 'ORD-1005', customer: 'David Wilson', product: 'Mechanical Keyboard', quantity: 1, amount: '$129', status: 'Processing', date: '2026-01-28' },
    { id: 'ORD-1006', customer: 'Lisa Anderson', product: 'Webcam HD', quantity: 2, amount: '$198', status: 'Cancelled', date: '2026-01-28' }
  ];

  filterStatus: string = 'All';
  
  get filteredOrders(): Order[] {
    if (this.filterStatus === 'All') {
      return this.orders;
    }
    return this.orders.filter(order => order.status === this.filterStatus);
  }

  getStatusClass(status: string): string {
    return status.toLowerCase();
  }

  getProcessingCount(): number {
    return this.orders.filter(o => o.status === 'Processing').length;
  }

  getShippedCount(): number {
    return this.orders.filter(o => o.status === 'Shipped').length;
  }

  getDeliveredCount(): number {
    return this.orders.filter(o => o.status === 'Delivered').length;
  }
}
