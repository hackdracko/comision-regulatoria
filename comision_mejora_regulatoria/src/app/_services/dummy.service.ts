import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';

@Injectable()
export class DummyService {
  constructor(private _http: HttpClient) { }

  getDummieOcr(document: string) {
    const url = 'assets/dummies/' + document;
    return this._http.get<any>(url, {responseType: 'json'}).toPromise();
  }
}