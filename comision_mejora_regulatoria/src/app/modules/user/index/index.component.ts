import { Component } from '@angular/core';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { DummyService } from 'src/app/_services/dummy.service';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.scss']
})
export class IndexComponent {
  public TEXTS: any;
  public users : any = [];

  constructor(private _dummyService: DummyService) {
    this.TEXTS = TextConstants;
  }

  ngOnInit(): void {
    this.getUsers();
  }

  getUsers() {
    this._dummyService.getDummieOcr('users.json').then(res => {
      this.users = res.data;
    });
  }
}
