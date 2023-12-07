import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CatalogsResponseModel } from '../_models/catalogs-response.model';
import { ResponseModel } from '../_models/response.model';
import { environment } from '@env/environment.development';

@Injectable({
  providedIn: 'root'
})
export class CatalogsService {

  constructor(private _http: HttpClient) { }

  getCatalogs() {
    const url = environment.apiUrl + 'catalogs/toUserRegister';
    return this._http.get<ResponseModel<CatalogsResponseModel[]>>(url, {responseType: 'json'}).toPromise();
  }

  getPublicOpinion() {
    const url = environment.apiUrl + 'catalogs/toPublicOpinion';
    return this._http.get<ResponseModel<CatalogsResponseModel[]>>(url, {responseType: 'json'}).toPromise();
  }
}
