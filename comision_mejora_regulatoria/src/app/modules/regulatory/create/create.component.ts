import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import * as moment from 'moment';
import { AgendaService } from 'src/app/_services/agenda.service';
import { SessionService } from 'src/app/_services/session.service';
import { RequestDetailResponseModel } from 'src/app/_models/requests-detail.response.model';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss']
})
export class CreateComponent {
  public form: FormGroup | any;
  public TEXTS: any;
  public showActions: boolean = false;
  public showExencion: boolean = false;
  private _idRequest: string | undefined;
  public dataRequest: RequestDetailResponseModel | undefined;

  constructor(
    private _router: Router,
    private _agendaService: AgendaService,
    private _sessionService: SessionService,
    private _activatedRoute: ActivatedRoute
  ) {
    this.TEXTS = TextConstants;
    this._idRequest = this._activatedRoute.snapshot.paramMap.get('id')!;
    this.showActions = this._idRequest ? false : true;
  }

  save(isComplete: boolean) {
    if(this._idRequest)  this.form.value.idRequest = this._idRequest;
    this.form.value.idAuthor = this._sessionService.getUser().idUser;
    this.form.value.isComplete = isComplete;
    let date = this.form.value.presentationDate ? (moment(this.form.value.presentationDate)).format('YYYY-MM-DD') : '';
    this.form.value.presentationDate = date;
    this._agendaService.create(this.form.value).then(res => {
      if(res.success) {
        this.goTo('regulatory/index');
      }
    });
  }

  getEventForm($value: FormBuilder | any) {
    this.form = $value;
  }

  getDataRequest($value: RequestDetailResponseModel) {
    this.dataRequest = $value;
    this.showActions = $value.isComplete ? false : true;
    this.showExencion = $value.hasCosts === null ? false : ($value.hasCosts ? false : true);
  }

  goTo(path: string) {
    this._router.navigateByUrl(path);
  }
}
