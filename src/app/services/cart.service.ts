import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../models/product';

@Injectable()
export class CartService {
  private readonly state = signal<Product[]>([]);
  readonly items = this.state.asReadonly();
  readonly quantity = computed(() => this.items().length);
  readonly total = computed(() => this.items().reduce((sum, item) => sum + item.price, 0));

  add(product: Product): void {
    this.state.update(items => [...items, product]);
  }

  clear(): void {
    this.state.set([]);
  }
}
