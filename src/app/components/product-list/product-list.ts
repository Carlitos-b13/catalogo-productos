import { Component, inject } from '@angular/core';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { ProductosService } from '../../productos.service';
import { ProductSearchComponent } from '../../product-search/product-search';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, ProductSearchComponent],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent {

  private servicio = inject(ProductosService);

  productos$ = this.servicio.productosFiltrados$;

  eliminar(id: number, nombre: string): void {
    if (confirm(`¿Deseas eliminar el producto "${nombre}"?`)) {
      this.servicio.eliminarProducto(id);
    }
  }
}
