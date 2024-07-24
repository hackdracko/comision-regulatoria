import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@env/environment.development';
import { ResponseModel } from '../_models/response.model';
import { UsersResponseModel } from '../_models/users-response.model';
import { AnalystsResponseModel } from '../_models/analysts-response.model';
import { UpdatePasswordRequestModel } from '../_models/update-password.request.model';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  constructor(private _http: HttpClient) { }

  get(page: number, size: number, search: string) {
    const url = environment.apiUrl + 'users/getAll';
    let params = new HttpParams();
    params = params.append('page', page);
    params = params.append('size', size);
    params = params.append('search', search);
    return this._http.get<ResponseModel<UsersResponseModel>>(url, {params: params, responseType: 'json'}).toPromise();
  }

  create(data: any) {
    const url = environment.apiUrl + 'users/create';
    return this._http.post<any>(url, data).toPromise();
  }

  update(data: any) {
    const url = environment.apiUrl + 'users/updateUser';
    return this._http.put<any>(url, data).toPromise();
  }

  delete(id: string, idAuthor: string) {
    const url = environment.apiUrl + 'users/remove';
    let params = new HttpParams();
    params = params.append('id', id);
    params = params.append('auth', idAuthor);
    return this._http.delete<any>(url, {params: params, responseType: 'json'}).toPromise();
  }

  getAnalysts() {
    const url = environment.apiUrl + 'users/getAllProfileAnalyst';
    return this._http.get<ResponseModel<AnalystsResponseModel[]>>(url, {responseType: 'json'}).toPromise();
  }

  updatePassword(data: UpdatePasswordRequestModel) {
    const url = environment.apiUrl + 'users/updatePassword';
    return this._http.put<any>(url, data).toPromise();
  }

  getAllSessions(page: number, size: number, search: string, idAuthor: string) {
    const url = environment.apiUrl + 'users/allSessions';
    let params = new HttpParams();
    params = params.append('page', page);
    params = params.append('size', size);
    params = params.append('search', search);
    params = params.append('admin', idAuthor);
    return this._http.get<ResponseModel<any>>(url, {params: params, responseType: 'json'}).toPromise();
  }

  deleteSessionByUser(idAuthor: string, userEmail: string) {
    const url = environment.apiUrl + 'users/removeSession';
    let params = new HttpParams();
    params = params.append('admin', idAuthor);
    params = params.append('userEmail', userEmail);
    return this._http.delete<any>(url, {params: params, responseType: 'json'}).toPromise();
  }
  
}
