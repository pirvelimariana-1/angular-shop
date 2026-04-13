import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {

  product: any;
  currentImage: number = 0;

  activeTab: string = 'details';

  reviews = [
    { name: 'Nino Giorgadze', rating: 5 },
    { name: 'Giorgi Beridze', rating: 4 }
  ];

  // ⭐ MODAL
  showModal: boolean = false;
  newRating: number = 0;
  newName: string = '';

  constructor(
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        this.product = data;
        this.cdr.detectChanges();
      });
  }

  goBack() {
    this.router.navigate(['/']);
  }

  nextImage() {
    if (this.product && this.currentImage < this.product.images.length - 1) {
      this.currentImage++;
    }
  }

  prevImage() {
    if (this.currentImage > 0) {
      this.currentImage--;
    }
  }

  getStars(rating: number): string {
    return '⭐'.repeat(Math.round(rating));
  }

  // ⭐ OPEN MODAL
  rateProduct() {
    this.showModal = true;
  }

  // ⭐ SUBMIT
  submitReview() {
    if (this.newName && this.newRating > 0) {
      this.reviews.push({
        name: this.newName,
        rating: this.newRating
      });

      this.newName = '';
      this.newRating = 0;
      this.showModal = false;
    }
  }

  addToCart(product: any) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
  }
}