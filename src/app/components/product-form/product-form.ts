import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductosService } from '../../productos.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductFormComponent {

  private fb = inject(FormBuilder);
  private servicio = inject(ProductosService);

  categorias = this.servicio.categorias.filter(c => c !== 'Todas');
  mensaje = '';

  formulario = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    categoria: ['Electrónica', Validators.required],
    precio: [0, [Validators.required, Validators.min(0.01)]],
    existencias: [1, [Validators.required, Validators.min(0)]],
    descripcion: ['', Validators.required],
    imagen: ['']
  });

  registrar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      this.mensaje = 'Revisa los campos del formulario.';
      return;
    }

    const datos = this.formulario.getRawValue();

    this.servicio.agregarProducto({
      ...datos,
      imagen: datos.imagen.trim() || 'https://placehold.co/600x400?text=Producto'
    });

    this.formulario.reset({
      nombre: '',
      categoria: 'Electrónica',
      precio: 0,
      existencias: 1,
      descripcion: '',
      imagen: ''
    });

    this.mensaje = 'Producto registrado correctamente.';
    setTimeout(() => this.mensaje = '', 3500);
  }
}
