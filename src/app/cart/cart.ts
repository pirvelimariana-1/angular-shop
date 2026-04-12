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
      this.calculateTotal();
    }
  }

  // ❌ წაშლა
  removeItem(index: number) {
    this.cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(this.cart));
    this.calculateTotal();
  }

  // 💰 ჯამი
  calculateTotal() {
    this.total = this.cart.reduce((sum, item) => sum + item.price, 0);
  }
}