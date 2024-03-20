import { SessionService } from './session.service';
import { EventEmitter, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
// import { environment } from './../../environments/environment';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '@env/environment.development';
import { ResponseModel } from '../_models/response.model';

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
    private _router: Router,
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
    let dataUsername = this._sessionService.getUser().username;
    if(dataUsername) {
      let data = {"email": dataUsername}
      const url = environment.apiUrl + 'users/logout';
      this._http.post<any>(url, data).subscribe(res => {
        this._sessionService.clearSession();
        this.setAuth(false);
        this._router.navigate(['/login']);
      });
    } else {
      this._sessionService.clearSession();
      this.setAuth(false);
      this._router.navigate(['/login']);
    }
  }

  setAuth(data: boolean) {
    this.isAuth.next(data);
  }

  getToken(data: any): Observable<any> {
    const url = environment.apiUrl + 'obtenerToken';
    return this._http.post<any>(url, data, {observe: 'response'});
  }

  getParams(key: string) {
    const url = environment.apiUrl + 'params/value';
    let params = new HttpParams();
    params = params.append('key', key);
    return this._http.get<ResponseModel<boolean>>(url, {params: params, responseType: 'json'}).toPromise();
  }
}
