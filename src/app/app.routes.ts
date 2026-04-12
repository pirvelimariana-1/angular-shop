import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { Cart } from './cart/cart';

export const routes = [
  { path: '', component: Products },
  { path: 'product/:id', component: ProductDetails },
  { path: 'cart', component: Cart }
];