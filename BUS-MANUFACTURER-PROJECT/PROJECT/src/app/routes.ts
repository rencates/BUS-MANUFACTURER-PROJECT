import { Routes } from "@angular/router";
import { SidebarComponent } from './sidebar/sidebar.component';
import { ComplexityComponent } from "./complexity/complexity.component";
import { ChartsComponent } from "./charts/charts.component";

const routeConfig:Routes=[
    {
        path:'sidebar',
        component:SidebarComponent,
        title:'Sidebar'
    },
    {
        path:'complexity',
        component:ComplexityComponent,
        title:'Dashboard'
    },
    {
        path:'charts',
        component:ChartsComponent,
        title:'Chart'
    }
    
];

export default routeConfig;