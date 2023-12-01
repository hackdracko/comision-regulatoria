import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, asyncScheduler, subscribeOn } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
    // BehaviorSubject con un valor booleano inicial de false
    public menu = new BehaviorSubject<boolean>(false);
    $menuObservable = this.menu.asObservable();
  
    constructor() { }
    
    setMenu(data: boolean) {
      this.menu.next(data);
    }
  
    getMenu() {
      return this.menu.value;
    }
}