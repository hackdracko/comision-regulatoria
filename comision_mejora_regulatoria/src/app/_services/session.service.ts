import { Injectable } from '@angular/core';

@Injectable()
export class SessionService {

  constructor(
  ) { }

  getSession(name: string) {
    return sessionStorage.getItem(name);
  }

  setSession(name: string, value: string) {
    sessionStorage.setItem(name, value);
  }

  clearSession() {
    sessionStorage.clear();
  }

  getToken() {
    return this.getSession('token');
  }

  setToken(token: string) {
    this.setSession('token', token);
  }

  setRole(role: string) {
    this.setSession('role', JSON.stringify(role));
  }

  getRole() {
    const role = sessionStorage.getItem('role');
    return role ? JSON.parse(role) : '';
  }
  
}
