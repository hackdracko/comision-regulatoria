import { SessionService } from './session.service';
import { EventEmitter, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
// import { environment } from './../../environments/environment';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  //private url = environment.HOSTNAME;
  private isAuth = new BehaviorSubject<boolean>(false);
  data$ = this.isAuth.asObservable();

  constructor(
    private _sessionService: SessionService,
    private _http: HttpClient,
    private _router: Router
  ) {
    this.isAuthenticated();
  }

  isAuthenticated(readOnly: boolean = false) {
    if(this._sessionService.getToken() != null) {
      if (!readOnly) this.setAuth(true);
      return true;
    }
    return false;
  }

  logout() {
    this._sessionService.clearSession();
    this.setAuth(false);
    this._router.navigate(['/login']);
  }

  setAuth(data: boolean) {
    this.isAuth.next(data);
  }
}
