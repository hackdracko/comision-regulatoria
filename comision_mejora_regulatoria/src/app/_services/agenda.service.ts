import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@env/environment.development';
import { AgendaPublicResponseModel } from '../_models/agenda-public.response.model';
import { ResponseModel } from '../_models/response.model';
import { RequestByRolResponseModel } from '../_models/request-by-rol.response.model';
import { PostingRequestModel } from '../_models/posting-request.model';
import { AssignAnalystRequestModel } from '../_models/assign-analyst-request.model';
import { RequestDetailResponseModel } from '../_models/requests-detail.response.model';
import { CostsARequestModel } from '../_models/costs-ar-request.model';
import { OpinionsByRolResponseModel } from '../_models/opinions-by-rol.response.model';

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

  getRequestByRole(id: string, page: number, size: number, search: string) {
    const url = environment.apiUrl + 'request/getRequestByRole';
    let params = new HttpParams();
    params = params.append('id', id);
    params = params.append('page', page);
    params = params.append('size', size);
    params = params.append('search', search);
    return this._http.get<ResponseModel<RequestByRolResponseModel[]>>(url, {params: params, responseType: 'json'}).toPromise();
  }

  postingRequest(data: PostingRequestModel) {
    const url = environment.apiUrl + 'request/posting';
    return this._http.put<ResponseModel<null>>(url, data).toPromise();
  }

  removeRequest(data: PostingRequestModel) {
    const url = environment.apiUrl + 'request/logicalRemoveAR';
    return this._http.put<ResponseModel<null>>(url, data).toPromise();
  }

  assignAnalyst(data: AssignAnalystRequestModel) {
    const url = environment.apiUrl + 'request/assignUserToAR';
    return this._http.put<ResponseModel<null>>(url, data).toPromise();
  }

  getRequesDetails(id: string, auth: string) {
    const url = environment.apiUrl + 'request/detailRequest';
    let params = new HttpParams();
    params = params.append('id', id);
    params = params.append('auth', auth);
    return this._http.get<ResponseModel<RequestDetailResponseModel>>(url, {params: params, responseType: 'json'}).toPromise();
  }

  costsAR(data: CostsARequestModel) {
    const url = environment.apiUrl + 'request/costsAR';
    return this._http.put<ResponseModel<null>>(url, data).toPromise();
  }

  getOpinionsByRequests(id: string, idAuthor: string) {
    const url = environment.apiUrl + 'request/opinionsByRequest';
    let params = new HttpParams();
    params = params.append('id', id);
    params = params.append('auth', idAuthor);
    return this._http.get<ResponseModel<OpinionsByRolResponseModel[]>>(url, {params: params, responseType: 'json'}).toPromise();
  }

  saveDictumFormat(data: any) {
    const url = environment.apiUrl + 'request/saveRegulatoryOpinionFormat';
    return this._http.post<any>(url, data).toPromise();
  }

  saveExencionFormat(data: any) {
    const url = environment.apiUrl + 'request/saveExemptionFormat';
    return this._http.post<any>(url, data).toPromise();
  }

  saveExanteFormat(data: any) {
    const url = environment.apiUrl + 'request/saveExanteFormat';
    return this._http.post<any>(url, data).toPromise();
  }

  evaluateInformation(data: any) {
    const url = environment.apiUrl + 'request/evaluateInformation';
    return this._http.post<any>(url, data).toPromise();
  }

  continuityRequest(data: any) {
    const url = environment.apiUrl + 'request/continuityRequest';
    return this._http.post<any>(url, data).toPromise();
  }

  getReport(idRequest: string) {
    return environment.apiUrl + 'request/jasper?idRequest=' + idRequest;
  }

  requestAir(data: PostingRequestModel) {
    const url = environment.apiUrl + 'request/requestAIR';
    return this._http.put<ResponseModel<null>>(url, data).toPromise();
  }

  metrics(auth: string) {
    const url = environment.apiUrl + 'metrics/all';
    let params = new HttpParams();
    params = params.append('auth', auth);
    return this._http.get<ResponseModel<null>>(url, {params: params, responseType: 'json'}).toPromise();
  }

  uploadFile(file: File, idRequest: string, idAuthor: string) {
    const url = environment.apiUrl + 'request/requestAIR';
    const formData: FormData = new FormData();
    formData.append('file', file, file.name);
    formData.append('idRequest', idRequest);
    formData.append('idAuthor', idAuthor);
    return this._http.put<any>(url, formData).toPromise();
  }

  downloadFile(id: string) {
    return environment.apiUrl + 'request/downloadFile?idRequest=' + id;
  }
}
