import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header';
import { SidebarComponent } from './components/sidebar/sidebar';
import { StatisticsComponent } from './components/statistics/statistics';
import { ProductFormComponent } from './components/product-form/product-form';
import { ProductListComponent } from './components/product-list/product-list';
import { ChartsComponent } from './components/charts/charts';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    SidebarComponent,
    StatisticsComponent,
    ProductFormComponent,
    ProductListComponent,
    ChartsComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
