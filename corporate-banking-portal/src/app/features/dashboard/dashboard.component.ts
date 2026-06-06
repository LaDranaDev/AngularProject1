import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { DashboardCardComponent } from './components/dashboard-card/dashboard-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgFor,DashboardCardComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  dashboardItems = [
  { title: 'Transferencias', description: 'Consulta y seguimiento de operaciones' },
  { title: 'Cuentas', description: 'Saldos y cuentas empresariales' },
  { title: 'Estados de cuenta', description: 'Consulta y descarga de estados' }
];
}
