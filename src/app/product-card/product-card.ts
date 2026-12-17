import { Component, inject, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Product } from '../models/product';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-product-card',
  imports: [DecimalPipe],
  templateUrl: './product-card.html'
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
  private readonly cart = inject(CartService);

  addToCart(): void {
    this.cart.add(this.product());
  }
}
