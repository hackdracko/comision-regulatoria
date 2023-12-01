import { CanActivateFn } from '@angular/router';
import { AuthService } from './../_services/auth.service';
import { inject } from '@angular/core';

export const AuthGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  if (!authService.isAuthenticated(true)) {
    authService.logout();
    console.log('YOU DON HAVE PERMISSION TO THIS URL');
    return false;
  }
  return true;
};