import { Routes } from '@angular/router';

export const ORDER_ROUTES: Routes = [
  {
    path: 'address',
    loadComponent: () =>
      import('./pages/address/address.component').then(
        (c) => c.AddressComponent,
      ),
    title: 'Address',
  },
];
