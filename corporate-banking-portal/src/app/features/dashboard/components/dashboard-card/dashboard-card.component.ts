import { Component } from '@angular/core';
import { Input } from '@angular/core';
import { DashboardItem } from '../../models/dashboard-item.model';

@Component({
  selector: 'app-dashboard-card',
  standalone: true,
  imports: [],
  templateUrl: './dashboard-card.component.html',
  styleUrl: './dashboard-card.component.css'
})
export class DashboardCardComponent {
  dashboardItems!: DashboardItem[];
  @Input() item!: DashboardItem;
}