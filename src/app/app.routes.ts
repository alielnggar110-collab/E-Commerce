import { Routes } from '@angular/router';

export const routes: Routes = [
  
  {
    path: '', // الصفحة الرئيسية لما تدخل الموقع
    loadChildren: () =>
      import('./modules/auth-modules/auth.routs').then((c) => c.AUTH_ROUTES),
  },
  {
    path: '', // هنا الـ User Layout (اللي فيه النافبار) هيشتغل جوه المسارات الفرعية
    loadChildren: () =>
      import('./modules/user-modules/user.routes').then((c) => c.USER_ROUTES),
  },
  
  {
    path: '**', // أي صفحة غلط
    loadComponent: () =>
      import('./shared/components/not-found/not-found.component').then(
        (c) => c.NotFoundComponent,
      ),
  },

];
