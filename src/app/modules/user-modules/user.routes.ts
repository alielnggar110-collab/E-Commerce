import { Routes } from '@angular/router';
import { UserComponent } from '../../layouts/user/user.component';
import { authGuard } from '../auth-modules/guard/auth.gaurd';
import { PRODUCTS_ROUTES } from './products/product.routes';
import { Cart_ROUTES } from './cart/cart.routes';
import { ORDER_ROUTES } from './order/order.routes';
import { Home_ROUTES } from './home/Home.routes';
import { ProductsDetailsComponent } from './products/pages/product-details/products-details.component';

export const USER_ROUTES: Routes = [
  {
    path: '',
    component: UserComponent,
    children: [
      ...Home_ROUTES,
      ...PRODUCTS_ROUTES,
      ...Cart_ROUTES,
      ...ORDER_ROUTES,
    ],
  },
];
