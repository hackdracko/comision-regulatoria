import { SessionService } from './session.service';
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
// import { environment } from './../../environments/environment';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable()
export class AuthService {
  //private url = environment.HOSTNAME;

  constructor(
    private _sessionService: SessionService,
    private _http: HttpClient,
    private _router: Router
  ) { }

  private loggedIn = new BehaviorSubject<boolean>(false);
  public readonly test: Observable<boolean> = this.loggedIn.asObservable();

  isAuthenticated() {
    if(this._sessionService.getToken() != null) {
      this.loggedIn.next(true);
      return true;
    }
    return false;
  }

  logout() {
    this._sessionService.clearSession();
    this.loggedIn.next(false);
    this._router.navigate(['/login']);
  }

  /* public auth(data: string) {
    return this._http.post<any>(this.url + '/authentication/token', data).toPromise();
  } */
}
