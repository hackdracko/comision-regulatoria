import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@env/environment.development';

@Injectable({
  providedIn: 'root'
})
export class PublicService {

  constructor(private _http: HttpClient) { }

  create(data: any) {
    const url = environment.apiUrl + 'request/create/publicOpinion';
    return this._http.post<any>(url, data).toPromise();
  }
}
