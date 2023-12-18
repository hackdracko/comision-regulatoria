import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, asyncScheduler, subscribeOn } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {
    // BehaviorSubject con un valor booleano inicial de false
    public loader = new BehaviorSubject<boolean>(false);
    $loaderObservable = this.loader.asObservable();
  
    constructor() { }
    
    setLoader(data: boolean) {
      this.loader.next(data);
    }
  
    getLoader() {
      return this.loader.value;
    }
}