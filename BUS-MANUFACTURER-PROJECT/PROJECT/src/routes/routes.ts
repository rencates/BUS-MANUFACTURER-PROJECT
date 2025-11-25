import { Routes } from '@angular/router';
import { ComplexityComponent } from '../app/complexity/complexity.component';
import { SidebarComponent } from '../app/sidebar/sidebar.component';
import { ChartsComponent } from '../app/charts/charts.component';


const routes: Routes = [
    {
        path: 'complexity',
        component: ComplexityComponent
    },
    {
        path: 'sidebar',
        component: SidebarComponent
    },
    {
        path: 'charts',
        component: ChartsComponent
    }
];

export default routes; 
