// product-list.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../button/button.component';

interface Product {
  id: number;
  title: string;
  description: string;
  price: string;
  imageUrl: string;
  badge?: string;
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ButtonComponent], // Importamos ButtonComponent
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
})
export class ProductListComponent {
  products: Product[] = [
    {
      id: 1,
      title: 'Laptop Dell XPS 15',
      description:
        'Potente laptop para desarrollo con procesador Intel i7, 16GB RAM y 512GB SSD',
      price: '$1,299.99',
      imageUrl:
        'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500',
      badge: 'Nuevo',
    },
    {
      id: 2,
      title: 'Mouse Logitech MX Master 3',
      description: 'Mouse ergonómico inalámbrico con precisión profesional',
      price: '$99.99',
      imageUrl:
        'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
      badge: 'Popular',
    },
    {
      id: 3,
      title: 'Teclado Mecánico Keychron',
      description:
        'Teclado mecánico RGB con switches Blue, perfecto para programadores',
      price: '$89.99',
      imageUrl:
        'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
    },
    {
      id: 4,
      title: 'Monitor LG UltraWide 34"',
      description: 'Monitor ultrawide 21:9 con resolución QHD y 144Hz',
      price: '$499.99',
      imageUrl:
        'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
      badge: 'Oferta',
    },
  ];

  handleBuy(productTitle: string): void {
    alert(`¡Agregaste "${productTitle}" al carrito! 🛒`);
  }

  handleViewDetails(productTitle: string): void {
    alert(`Viendo detalles de: ${productTitle} 👀`);
  }
}
