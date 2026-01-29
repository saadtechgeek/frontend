import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-order-tracking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './order-tracking.component.html',
  styleUrls: ['./order-tracking.component.css']
})
export class OrderTrackingComponent {
  trackingNumber: string = '';
  trackingResult: any = null;
  isSearched: boolean = false;

  trackOrder() {
    this.isSearched = true;
    // Simulate tracking lookup
    if (this.trackingNumber.toLowerCase().includes('ord')) {
      this.trackingResult = {
        orderId: this.trackingNumber,
        status: 'In Transit',
        currentLocation: 'Distribution Center, Chicago, IL',
        estimatedDelivery: '2026-01-30',
        carrier: 'Express Shipping',
        trackingEvents: [
          { date: '2026-01-28 08:00 AM', location: 'New York, NY', event: 'Package received' },
          { date: '2026-01-28 02:30 PM', location: 'Philadelphia, PA', event: 'In transit' },
          { date: '2026-01-29 09:15 AM', location: 'Pittsburgh, PA', event: 'In transit' },
          { date: '2026-01-29 04:45 PM', location: 'Chicago, IL', event: 'Arrived at distribution center' },
        ]
      };
    } else {
      this.trackingResult = null;
    }
  }

  reset() {
    this.trackingNumber = '';
    this.trackingResult = null;
    this.isSearched = false;
  }
}
