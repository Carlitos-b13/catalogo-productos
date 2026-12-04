import { Component, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { ProductosService } from '../../productos.service';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe],
  templateUrl: './statistics.html',
  styleUrl: './statistics.css'
})
export class StatisticsComponent {
  private servicio = inject(ProductosService);
  estadisticas$ = this.servicio.estadisticas$;
}
