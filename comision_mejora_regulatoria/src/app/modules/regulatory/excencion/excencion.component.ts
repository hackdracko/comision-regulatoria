import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { DummyService } from 'src/app/_services/dummy.service';
import { MessageComponent } from 'src/app/common/message/message.component';
import * as moment from 'moment';
import { CatalogsService } from 'src/app/_services/catalogs.service';
import { CatalogsResponseModel } from 'src/app/_models/catalogs-response.model';

@Component({
  selector: 'app-excencion',
  templateUrl: './excencion.component.html',
  styleUrls: ['./excencion.component.scss']
})
export class ExcencionComponent {
  public form: FormGroup;
  public enableDatepicker: Boolean = false;
  public TEXTS: any;
  public minDate: any;
  public subjects: CatalogsResponseModel | undefined;
  public directions: CatalogsResponseModel | undefined;
  public showActions: boolean = true;

  constructor(
    private _formBuilder: FormBuilder
  ) {
    this.TEXTS = TextConstants;
    this.initForm();
    this.minDate = moment(new Date()).format('YYYY-MM-DD');
  }

  initForm() {
    this.form = this._formBuilder.group({
      dependency: ['', [Validators.required, Validators.minLength(3)]],
      reception: ['', [Validators.required, Validators.minLength(3)]],
      shipment: ['', [Validators.required, Validators.minLength(3)]],
      typeRegulation: ['', [Validators.required, Validators.minLength(3)]],
      antecedent: ['', [Validators.required, Validators.minLength(3)]],
      reduction: ['', [Validators.required, Validators.minLength(3)]],
      previousName: ['', [Validators.required, Validators.minLength(3)]],
      justifyPublic: ['', [Validators.required, Validators.minLength(3)]],
      legalBasis: ['', [Validators.required, Validators.minLength(3)]],
      explanation: ['', [Validators.required, Validators.minLength(3)]],
      justifyReasons: ['', [Validators.required, Validators.minLength(3)]],
    });
  }

  get dependency() {
    return this.form.get('dependency');
  }

  get reception() {
    return this.form.get('reception');
  }

  get shipment() {
    return this.form.get('shipment');
  }

  get typeRegulation() {
    return this.form.get('typeRegulation');
  }

  get antecedent() {
    return this.form.get('antecedent');
  }

  get reduction() {
    return this.form.get('reduction');
  }

  get previousName() {
    return this.form.get('previousName');
  }

  get justifyPublic() {
    return this.form.get('justifyPublic');
  }

  get legalBasis() {
    return this.form.get('legalBasis');
  }

  get explanation() {
    return this.form.get('explanation');
  }

  get justifyReasons() {
    return this.form.get('justifyReasons');
  }

}
