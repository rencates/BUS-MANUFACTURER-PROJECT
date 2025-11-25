import { Component, OnInit } from '@angular/core';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-charts',
  standalone: true,
  templateUrl: './charts.component.html',
  styleUrls: ['./charts.component.css'],
})
export class ChartsComponent implements OnInit {
  lineChart: any;

  ngOnInit() {
    this.createChart();
  }

  createChart() {
    const ctx = document.getElementById('myChart') as HTMLCanvasElement;
    if (ctx) {
      this.lineChart = new Chart(ctx, {
        type: 'scatter',
        data: {
          labels: [0, 4, 8, 12, 16, 20],
          datasets: [
            {
              label: 'Value + Cost/Complexity',
              data: [0, 5, 10, 15, 20, 25],
              borderColor: 'rgba(75, 192, 192, 1)',
              borderWidth: 5,
              
            },
          ],
        },
        options: {
          responsive: true,
          scales: {
            x: {
              grid: {
              },
              title: {
                display: true,
                text: 'Cost/Complexity',
                color: 'black',
                font: {
                  size: 19, // Başlık font boyutunu arttırın
                  weight: 'bold',
                },
              },
            },
            y: {
              beginAtZero: true,
              title: {
                display: true,
                text: 'Value',
                color: 'black',
                font: {
                  size: 19, // Başlık font boyutunu arttırın
                  weight: 'bold',
                },
              },
            },
          },
        },
      });
    } else {
      console.error('Canvas element not found!');
    }
  }
}
