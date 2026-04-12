import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {

  product: any;
  currentImage: number = 0;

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

  // ⭐ rating ფუნქცია
  getStars(rating: number): string {
    return '⭐'.repeat(Math.round(rating));
  }
}