import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service'; // تأكد إن مسار الـ Service صحيح

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // لو الـ islogin رجع true (يعني فيه توكن)
  if (authService.isloogedin()) {
    router.navigate(['/Home'])
    return true; // سمحله يكمل
  } else {
    // لو مفيش توكن، اقذفه على صفحة الـ Login
    router.navigate(['/login']);
    return false; //امنعه يكمل
  }
};