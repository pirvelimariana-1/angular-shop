import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
})
export class Cart implements OnInit {

  cart: any[] = [];
  total: number = 0;

  ngOnInit() {
    const savedCart = localStorage.getItem('cart');

    if (savedCart) {
      this.cart = JSON.parse(savedCart);

      // 👉 თითოეულს quantity დავუმატოთ
      this.cart.forEach(item => {
        if (!item.quantity) {
          item.quantity = 1;
        }
      });

      this.calculateTotal();
    }
  }

  increase(item: any) {
    item.quantity++;
    this.saveCart();
  }

  decrease(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
      this.saveCart();
    }
  }

  removeItem(index: number) {
    this.cart.splice(index, 1);
    this.saveCart();
  }

  calculateTotal() {
    this.total = this.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
    this.calculateTotal();
  }

  getStars(rating: number): string {
    return '⭐'.repeat(Math.round(rating));
  }
}