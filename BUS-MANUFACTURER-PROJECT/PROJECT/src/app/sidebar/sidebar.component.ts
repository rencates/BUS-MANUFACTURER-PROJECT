import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Router,RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  standalone: true,
})
export class SidebarComponent implements AfterViewInit {
  @ViewChild('menuLinks', { static: false }) menuLinks!: ElementRef;
  @ViewChild('Dashboard', { static: false }) Dashboard!: ElementRef;
  @ViewChild('Sidebar', { static: false }) Sidebar!: ElementRef;

  menuActive: boolean = false;
    // DashboardActive: boolean = false;

  // SidebarActive:boolean=false;
  constructor(private router : Router) {}
    
  ngAfterViewInit() {
    // ViewChild elemanları burada erişilebilir.
  }

  toggleMenu() {
    this.menuActive = !this.menuActive;
    if (this.menuLinks) {
      this.menuLinks.nativeElement.classList.toggle('show', this.menuActive);
    } else {
      console.error('Menu links not found');
    }

    const toggleElement = document.getElementById('menu-toggle');
    if (toggleElement) {
      toggleElement.classList.toggle('active', this.menuActive);
    }
  }

  showDashboard() {
    this.router.navigateByUrl('/complexity');
    }

    showSidebar(){
      this.router.navigateByUrl('/sidebar');
    }

    showCharts(){
      this.router.navigateByUrl('/charts');
    }
}
