import { Component, EventEmitter, Output } from '@angular/core';
import { TextConstants } from 'src/app/_constants/texts.contants';

@Component({
  selector: 'app-searcher',
  templateUrl: './searcher.component.html',
  styleUrls: ['./searcher.component.scss'],
})
export class SearcherComponent {
  public TEXTS: any;
  public searchValue: string = '';
  private lastChangeTimer: any;
  @Output() searcherEvent = new EventEmitter<any>();

  constructor(){
    this.TEXTS = TextConstants;
  }

  search(value: any) {
    console.log('VAL');
    console.log(value);
    clearTimeout(this.lastChangeTimer);

    this.lastChangeTimer = setTimeout(() => {
        if (value) {
          if(this.searchValue.length >= 3) {
            console.log(this.searchValue);
            this.searcherEvent.emit(this.searchValue);
          }
        } else {
          this.searcherEvent.emit('');
        }
      }, 500);
  }

}
