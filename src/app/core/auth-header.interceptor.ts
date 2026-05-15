import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../modules/auth-modules/services/auth.service';

export const authHeaderInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('Interceptor is working 🚀', req);

  //interceptor
  const authService = inject(AuthService);

  const token = authService.gettoken();

  if (req.url.includes('cart') || req.url.includes('address')) { // لو عايز احددو علي سكوب معين // 
    if (token) {
      req = req.clone({
        //setHeaders: { token },
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      });
    }
  }

  /*if (token) {
    req = req.clone({
      //setHeaders: { token },
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }*/
  console.log('After clone:', req);
  //
  return next(req);
};
