import { Routes } from '@angular/router';
import { AuthComponent } from '../../layouts/auth/auth.component';
import { authGuard } from '../auth-modules/guard/auth.gaurd';
import { isloogedingaurd } from '../auth-modules/guard/loogedin.gaurd';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: AuthComponent,
    children: [
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./pages/register/register.component').then(
            (c) => c.RegisterComponent,
          ),
        title: 'Register',
      },
      {
        path: 'login',
        loadComponent: () =>
          import('./pages/login/login.component').then((c) => c.LoginComponent),
        title: 'Login',
        canActivate: [isloogedingaurd],
      },

      {
        path: 'forgetpassw',
        loadComponent: () =>
          import('./pages/forgetpassw/forgetpassw.component').then(
            (c) => c.ForgetpasswComponent,
          ),
        title: 'Forget Password',
      },
     
    ],
  },
];
