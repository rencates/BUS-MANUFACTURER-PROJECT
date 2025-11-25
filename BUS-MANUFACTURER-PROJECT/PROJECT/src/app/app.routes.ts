import { Routes } from '@angular/router';
import { ComplexityComponent } from './complexity/complexity.component';
import { ChartsComponent } from './charts/charts.component';
import { SidebarComponent } from './sidebar/sidebar.component';

export const routes: Routes = [

  
  { path: 'sidebar', component: SidebarComponent },
  { path: 'complexity', component: ComplexityComponent },
  { path: 'charts', component: ChartsComponent },
];
