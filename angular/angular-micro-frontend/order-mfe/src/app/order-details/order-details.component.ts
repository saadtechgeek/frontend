import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-order-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.css']
})
export class OrderDetailsComponent implements OnInit {
  orderId: string = '';
  
  orderDetails = {
    id: '',
    customer: 'John Smith',
    email: 'john.smith@example.com',
    phone: '+1 (555) 123-4567',
    product: 'Laptop Pro 15"',
    quantity: 1,
    price: '$1,299',
    subtotal: '$1,299',
    tax: '$104',
    shipping: '$15',
    total: '$1,418',
    status: 'Delivered',
    orderDate: '2026-01-25',
    deliveryDate: '2026-01-28',
    shippingAddress: {
      street: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zip: '10001',
      country: 'USA'
    }
  };

  timeline = [
    { date: '2026-01-25 10:30 AM', event: 'Order Placed', status: 'completed' },
    { date: '2026-01-25 02:45 PM', event: 'Payment Confirmed', status: 'completed' },
    { date: '2026-01-26 09:00 AM', event: 'Order Shipped', status: 'completed' },
    { date: '2026-01-27 11:20 AM', event: 'In Transit', status: 'completed' },
    { date: '2026-01-28 03:15 PM', event: 'Delivered', status: 'completed' }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.orderId = this.route.snapshot.paramMap.get('id') || '';
    this.orderDetails.id = this.orderId;
  }
}
