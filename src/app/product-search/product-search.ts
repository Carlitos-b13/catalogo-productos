import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { startWith, distinctUntilChanged } from 'rxjs';
import { ProductosService } from '../productos.service';

@Component({
  selector: 'app-product-search',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-search.html',
  styleUrl: './product-search.css'
})
export class ProductSearchComponent {

  private servicio = inject(ProductosService);

  busqueda = new FormControl('', { nonNullable: true });
  categoria = new FormControl('Todas', { nonNullable: true });
  orden = new FormControl('ninguno', { nonNullable: true });

  categorias = this.servicio.categorias;

  constructor() {
    this.busqueda.valueChanges.pipe(
      startWith(this.busqueda.value),
      distinctUntilChanged()
    ).subscribe(texto => {
      this.servicio.cambiarBusqueda(texto);
    });

    this.categoria.valueChanges.subscribe(categoria => {
      this.servicio.cambiarCategoria(categoria);
    });

    this.orden.valueChanges.subscribe(orden => {
      this.servicio.cambiarOrden(orden);
    });
  }

  limpiarFiltros(): void {
    this.busqueda.setValue('');
    this.categoria.setValue('Todas');
    this.orden.setValue('ninguno');
  }
}
