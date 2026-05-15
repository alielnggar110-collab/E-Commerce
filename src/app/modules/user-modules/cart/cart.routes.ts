import { Routes } from '@angular/router';

export const Cart_ROUTES: Routes = [

  {
    path: 'cart',
    loadComponent: () =>
      import('../cart/components/cart-item/cart-item.component').then((c) => c.CartItemComponent),
    title: 'Cart',
  },
];
