import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@env/environment.development';
import { AgendaPublicResponseModel } from '../_models/agenda-public.response';
import { ResponseModel } from '../_models/response.model';

@Injectable({
  providedIn: 'root'
})
export class AgendaService {

  constructor(private _http: HttpClient) { }

  create(data: any) {
    const url = environment.apiUrl + 'request/create';
    return this._http.post<any>(url, data).toPromise();
  }

  getPublic() {
    const url = environment.apiUrl + 'request/getAllPosting';
    return this._http.get<ResponseModel<AgendaPublicResponseModel[]>>(url, {responseType: 'json'}).toPromise();
  }
}
