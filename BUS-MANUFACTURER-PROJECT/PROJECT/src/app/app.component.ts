import { Component, ElementRef, ViewChild, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ComplexityComponent } from './complexity/complexity.component';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SidebarComponent } from './sidebar/sidebar.component';
import { ChartsComponent } from './charts/charts.component';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    ComplexityComponent,
    SidebarComponent,
    CommonModule,
    ChartsComponent,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  title = 'PROJECT';

  lineChart: any;

  ngOnInit() {
    this.createChart();
  }

  createChart() {
    const ctx = document.getElementById('myChart') as HTMLCanvasElement;
    this.lineChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: [0, 4, 8, 12, 16, 20], // X ekseni (Cost/Complexity)
        datasets: [{
          label: 'Graph',
          data: [0, 5, 10, 15, 20, 25],
          borderColor: 'rgba(75, 192, 192, 1)',
          borderWidth: 5,
        }],
      },
      options: {
        responsive: true,
        scales: {
          x: {
            title: {
              display: true,
              text: 'Cost/Complexity', // X ekseni etiketi
            },
          },
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Value', // Y ekseni etiketi
            },
          },
        },
      },
    });
  }
}
