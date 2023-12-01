import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CatalogsResponseModel } from '../_models/catalogs-response.model';
import { ResponseModel } from '../_models/response.model';

@Injectable({
  providedIn: 'root'
})
export class CatalogsService {

  constructor(private _http: HttpClient) { }

  getCatalogs() {
    const url = 'assets/dummies/catalogs.json';
    return this._http.get<ResponseModel<CatalogsResponseModel[]>>(url, {responseType: 'json'}).toPromise();
  }
}
