import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map, debounceTime, distinctUntilChanged, startWith } from 'rxjs';

export interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  existencias: number;
  descripcion: string;
  imagen: string;
}

export interface Estadisticas {
  total: number;
  promedio: number;
  minimo: number;
  maximo: number;
  existenciasTotales: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductosService {

  private productosSubject = new BehaviorSubject<Producto[]>([
    { id: 1, nombre: 'Nike Air Max 270', categoria: 'Calzado', precio: 2300, existencias: 15, descripcion: 'Tenis deportivos cómodos para uso diario.', imagen: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600' },
    { id: 2, nombre: 'Adidas Ultraboost', categoria: 'Calzado', precio: 2800, existencias: 12, descripcion: 'Calzado deportivo con excelente amortiguación.', imagen: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600' },
    { id: 3, nombre: 'Puma RS-X', categoria: 'Calzado', precio: 1900, existencias: 8, descripcion: 'Tenis modernos con diseño urbano.', imagen: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600' },
    { id: 4, nombre: 'Samsung Galaxy S24', categoria: 'Electrónica', precio: 14500, existencias: 7, descripcion: 'Smartphone con pantalla de alta resolución.', imagen: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600' },
    { id: 5, nombre: 'iPhone 15', categoria: 'Electrónica', precio: 16500, existencias: 5, descripcion: 'Teléfono inteligente Apple.', imagen: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600' },
    { id: 6, nombre: 'Audífonos Sony', categoria: 'Electrónica', precio: 1800, existencias: 20, descripcion: 'Audífonos inalámbricos con sonido envolvente.', imagen: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600' },
    { id: 7, nombre: 'Laptop Lenovo IdeaPad', categoria: 'Electrónica', precio: 12500, existencias: 6, descripcion: 'Laptop ideal para estudiar y trabajar.', imagen: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600' },
    { id: 8, nombre: 'Reloj inteligente', categoria: 'Accesorios', precio: 1200, existencias: 14, descripcion: 'Reloj inteligente con monitor de actividad.', imagen: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600' },
    { id: 9, nombre: 'Mochila urbana', categoria: 'Accesorios', precio: 750, existencias: 18, descripcion: 'Mochila resistente para escuela y viajes.', imagen: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600' },
    { id: 10, nombre: 'Gorra deportiva', categoria: 'Accesorios', precio: 450, existencias: 25, descripcion: 'Gorra ajustable para actividades al aire libre.', imagen: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600' },
    { id: 11, nombre: 'Silla ergonómica', categoria: 'Hogar', precio: 3200, existencias: 4, descripcion: 'Silla cómoda para oficina y estudio.', imagen: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=600' },
    { id: 12, nombre: 'Lámpara de escritorio', categoria: 'Hogar', precio: 850, existencias: 11, descripcion: 'Lámpara moderna para espacios de trabajo.', imagen: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600' },
    { id: 13, nombre: 'Cafetera eléctrica', categoria: 'Hogar', precio: 1100, existencias: 9, descripcion: 'Prepara café fácilmente en casa.', imagen: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600' },
    { id: 14, nombre: 'Balón de fútbol', categoria: 'Deportes', precio: 650, existencias: 16, descripcion: 'Balón resistente para entrenamiento.', imagen: 'https://images.unsplash.com/photo-1614632537190-23e4146777db?w=600' },
    { id: 15, nombre: 'Mancuernas', categoria: 'Deportes', precio: 900, existencias: 10, descripcion: 'Juego de pesas para ejercicio en casa.', imagen: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600' },
    { id: 16, nombre: 'Tapete de yoga', categoria: 'Deportes', precio: 550, existencias: 13, descripcion: 'Tapete antideslizante para yoga.', imagen: 'https://images.unsplash.com/photo-1603988363607-e1e4a66962c4?w=600' },
    { id: 17, nombre: 'Cámara Canon', categoria: 'Electrónica', precio: 9800, existencias: 3, descripcion: 'Cámara digital para fotografía.', imagen: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600' },
    { id: 18, nombre: 'Lentes de sol', categoria: 'Accesorios', precio: 950, existencias: 17, descripcion: 'Lentes modernos con protección solar.', imagen: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600' },
    { id: 19, nombre: 'Sudadera deportiva', categoria: 'Ropa', precio: 890, existencias: 8, descripcion: 'Sudadera cómoda para cualquier ocasión.', imagen: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600' },
    { id: 20, nombre: 'Playera básica', categoria: 'Ropa', precio: 350, existencias: 22, descripcion: 'Playera casual de algodón.', imagen: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600' },
    { id: 21, nombre: 'Chaqueta urbana', categoria: 'Ropa', precio: 1500, existencias: 6, descripcion: 'Chaqueta moderna para uso diario.', imagen: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600' },
    { id: 22, nombre: 'Teclado mecánico', categoria: 'Electrónica', precio: 1350, existencias: 19, descripcion: 'Teclado para productividad y videojuegos.', imagen: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600' },
    { id: 23, nombre: 'Mouse inalámbrico', categoria: 'Electrónica', precio: 600, existencias: 21, descripcion: 'Mouse ergonómico y práctico.', imagen: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600' },
    { id: 24, nombre: 'Botella deportiva', categoria: 'Deportes', precio: 300, existencias: 30, descripcion: 'Botella reutilizable para mantenerte hidratado.', imagen: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600' }
  ]);

  private busquedaSubject = new BehaviorSubject<string>('');
  private categoriaSubject = new BehaviorSubject<string>('Todas');
  private ordenSubject = new BehaviorSubject<string>('ninguno');

  productos$ = this.productosSubject.asObservable();

  categorias = [
    'Todas',
    'Calzado',
    'Electrónica',
    'Accesorios',
    'Hogar',
    'Deportes',
    'Ropa'
  ];

  productosFiltrados$ = combineLatest([
    this.productos$,
    this.busquedaSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ),
    this.categoriaSubject,
    this.ordenSubject
  ]).pipe(
    map(([productos, texto, categoria, orden]) => {
      let resultado = productos.filter(producto => {
        const coincideNombre = producto.nombre.toLowerCase().includes(texto);
        const coincideCategoria = categoria === 'Todas' || producto.categoria === categoria;

        return coincideNombre && coincideCategoria;
      });

      if (orden === 'menor') {
        resultado = [...resultado].sort((a, b) => a.precio - b.precio);
      }

      if (orden === 'mayor') {
        resultado = [...resultado].sort((a, b) => b.precio - a.precio);
      }

      return resultado;
    })
  );

  estadisticas$ = this.productos$.pipe(
    map(productos => {
      const total = productos.length;

      const suma = productos.reduce(
        (acumulado, producto) => acumulado + producto.precio,
        0
      );

      const precios = productos.map(producto => producto.precio);

      return {
        total,
        promedio: total ? suma / total : 0,
        minimo: total ? Math.min(...precios) : 0,
        maximo: total ? Math.max(...precios) : 0,
        existenciasTotales: productos.reduce(
          (acumulado, producto) => acumulado + producto.existencias,
          0
        )
      };
    })
  );

  cambiarBusqueda(texto: string): void {
    this.busquedaSubject.next(texto.trim().toLowerCase());
  }

  cambiarCategoria(categoria: string): void {
    this.categoriaSubject.next(categoria);
  }

  cambiarOrden(orden: string): void {
    this.ordenSubject.next(orden);
  }

  agregarProducto(producto: Omit<Producto, 'id'>): void {
    const productos = this.productosSubject.value;

    const nuevoProducto: Producto = {
      ...producto,
      id: productos.length
        ? Math.max(...productos.map(p => p.id)) + 1
        : 1
    };

    this.productosSubject.next([...productos, nuevoProducto]);
  }

  eliminarProducto(id: number): void {
    const productosActualizados = this.productosSubject.value.filter(
      producto => producto.id !== id
    );

    this.productosSubject.next(productosActualizados);
  }
}
