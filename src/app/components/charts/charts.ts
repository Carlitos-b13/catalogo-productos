import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy,
  inject
} from '@angular/core';

import { Chart, registerables } from 'chart.js';
import { Subscription } from 'rxjs';
import { ProductosService } from '../../productos.service';

Chart.register(...registerables);

@Component({
  selector: 'app-charts',
  standalone: true,
  templateUrl: './charts.html',
  styleUrl: './charts.css'
})
export class ChartsComponent implements AfterViewInit, OnDestroy {

  private servicio = inject(ProductosService);
  private suscripcion?: Subscription;

  @ViewChild('graficaBarras') graficaBarras!: ElementRef<HTMLCanvasElement>;
  @ViewChild('graficaCircular') graficaCircular!: ElementRef<HTMLCanvasElement>;

  private barras?: Chart;
  private circular?: Chart;

  ngAfterViewInit(): void {
    this.barras = new Chart(this.graficaBarras.nativeElement, {
      type: 'bar',
      data: {
        labels: [],
        datasets: [{
          label: 'Cantidad de productos',
          data: [],
          backgroundColor: '#7568df',
          borderRadius: 7,
          maxBarThickness: 45
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { precision: 0 }
          }
        }
      }
    });

    this.circular = new Chart(this.graficaCircular.nativeElement, {
      type: 'doughnut',
      data: {
        labels: [],
        datasets: [{
          data: [],
          backgroundColor: [
            '#7568df',
            '#35b987',
            '#efa84b',
            '#4997df',
            '#e56b85',
            '#8e9aab'
          ],
          borderWidth: 0,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              usePointStyle: true,
              padding: 18
            }
          }
        }
      }
    });

    this.suscripcion = this.servicio.productos$.subscribe(productos => {
      const categorias = [...new Set(productos.map(p => p.categoria))];

      const cantidades = categorias.map(categoria =>
        productos.filter(p => p.categoria === categoria).length
      );

      if (this.barras) {
        this.barras.data.labels = categorias;
        this.barras.data.datasets[0].data = cantidades;
        this.barras.update();
      }

      if (this.circular) {
        this.circular.data.labels = categorias;
        this.circular.data.datasets[0].data = cantidades;
        this.circular.update();
      }
    });
  }

  ngOnDestroy(): void {
    this.suscripcion?.unsubscribe();
    this.barras?.destroy();
    this.circular?.destroy();
  }
}
