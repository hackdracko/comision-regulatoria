import { Injectable } from '@angular/core';

@Injectable()
export class SessionService {

  constructor(
  ) { }

  version() {
    return '0.0.25';
  }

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

  setUser(user: string) {
    this.setSession('user', JSON.stringify(user));
  }

  getUser() {
    const user = sessionStorage.getItem('user');
    return user ? JSON.parse(user) : '';
  }
}
