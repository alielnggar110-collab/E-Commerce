import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service'; // تأكد إن مسار الـ Service صحيح

export const isloogedingaurd: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isloogedin()) {
        router.navigate(['/products']);
    return false; 
  } else {
    return true; 
  }
};