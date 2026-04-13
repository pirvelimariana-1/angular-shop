import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']   // ❗ ძალიან მნიშვნელოვანია
})
export class Products implements OnInit {

  products: any[] = [];
  searchText: string = '';
  selectedCategory: string = '';

  cartCount: number = 0;
  cart: any[] = [];

  constructor(
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit() {
    Promise.all([
      fetch('https://dummyjson.com/products/category/smartphones').then(res => res.json()),
      fetch('https://dummyjson.com/products/category/laptops').then(res => res.json())
    ]).then(([phones, laptops]) => {
      this.products = [...phones.products, ...laptops.products];
      this.cdr.detectChanges();
    });

    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.cart = JSON.parse(savedCart);
      this.cartCount = this.cart.length;
    }
  }

  goToDetails(id: number) {
    this.router.navigate(['/product', id]);
  }

  goToCart() {
    this.router.navigate(['/cart']);
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }

  addToCart(product: any) {
    this.cart.push(product);
    this.cartCount++;
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  getStars(rating: number): string {
    return '⭐'.repeat(Math.round(rating));
  }
}