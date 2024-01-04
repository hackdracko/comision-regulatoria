import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CatalogsElementsResponseModel, CatalogsResponseModel } from '../_models/catalogs-response.model';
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

  getCatalogsExemption() {
    const url = environment.apiUrl + 'catalogs/toExemptionFormat';
    return this._http.get<ResponseModel<CatalogsResponseModel[]>>(url, {responseType: 'json'}).toPromise();
  }

  getCatalogsExante() {
    const url = environment.apiUrl + 'catalogs/toExanteFormat';
    return this._http.get<ResponseModel<CatalogsResponseModel[]>>(url, {responseType: 'json'}).toPromise();
  }

  getPublicOpinion() {
    const url = environment.apiUrl + 'catalogs/toPublicOpinion';
    return this._http.get<ResponseModel<CatalogsResponseModel[]>>(url, {responseType: 'json'}).toPromise();
  }

  getCatalogDirections(id: string) {
    const url = environment.apiUrl + 'catalogs/directionsBySO';
    let params = new HttpParams();
    params = params.append('id', id);
    return this._http.get<ResponseModel<CatalogsElementsResponseModel[]>>(url, {params: params, responseType: 'json'}).toPromise();
  }
}
