import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { DummyService } from 'src/app/_services/dummy.service';

@Component({
  selector: 'app-supervisor',
  templateUrl: './supervisor.component.html',
  styleUrls: ['./supervisor.component.scss']
})
export class SupervisorComponent {
  public TEXTS: any;
  public requests : any = [];

  constructor(private _dummyService: DummyService,
    private _router: Router) {
    this.TEXTS = TextConstants;
  }

  ngOnInit(): void {
    this.getRequests();
  }

  getRequests() {
    this._dummyService.getDummieOcr('requests.json').then(res => {
      this.requests = res.data;
    });
  }

  goTo(path: string) {
    this._router.navigateByUrl(path);
  }
}
