import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { RequestDetailResponseModel } from 'src/app/_models/requests-detail.response.model';

@Component({
  selector: 'app-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.scss']
})
export class ViewComponent {
  public form: FormGroup | any;
  public TEXTS: any;
  public showExencion: boolean = false;
  public showExante: boolean = false;
  public showDictamen: boolean = false;
  public dataRequest: RequestDetailResponseModel | undefined;

  constructor(
  ) {
    this.TEXTS = TextConstants;
  }

  getEventForm($value: FormBuilder | any) {
    this.form = $value;
  }

  getDataRequest($value: RequestDetailResponseModel) {
    this.dataRequest = $value;
    this.showDictamen = $value.hasCosts === null ? false : ($value.hasCosts === 1 ? true : false);
    this.showExencion = $value.hasCosts === null ? false : ($value.hasCosts === 2 ? true : false);
    this.showExante = $value.exanteFormatData === null ? false : ($value.hasCosts === 3 ? true : false);
  }

}
