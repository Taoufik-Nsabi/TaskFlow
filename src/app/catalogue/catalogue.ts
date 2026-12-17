import { Component, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ProductCardComponent } from '../product-card/product-card';
import { CartService } from '../services/cart.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-catalogue',
  imports: [ProductCardComponent, DecimalPipe],
  providers: [CartService],
  templateUrl: './catalogue.html'
})
export class CatalogueComponent {
  readonly products = signal<Product[]>([
    { id: 1, name: 'Wireless headphones', price: 250, category: 'Audio' },
    { id: 2, name: 'Optical mouse', price: 90, category: 'Accessories' },
    { id: 3, name: 'Compact keyboard', price: 390, category: 'Accessories' },
    { id: 4, name: 'Desk mat', price: 60, category: 'Workspace' }
  ]);

  constructor(public readonly cart: CartService) {}
}
