import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private _showMenuSubject = new BehaviorSubject<boolean>(false);

  constructor() { }

  // BehaviorSubject con un valor booleano inicial de false
  private _booleanSubject = new BehaviorSubject<boolean>(false);

  // Propiedad expuesta como observable para que los componentes se suscriban
  boolean$ = this._booleanSubject.asObservable();

  // Método para cambiar el valor booleano
  setBooleanValue(value: boolean) {
    this._booleanSubject.next(value);
  }
}