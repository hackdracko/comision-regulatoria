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
  selector: 'app-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.scss']
})
export class ViewComponent {
  public form: FormGroup;
  public enableDatepicker: Boolean = false;
  public TEXTS: any;
  public minDate: any;
  public subjects: CatalogsResponseModel | undefined;
  public directions: CatalogsResponseModel | undefined;
  public showActions: boolean = true;

  constructor(
    private _formBuilder: FormBuilder,
    private _dialog: MatDialog,
    private _router: Router,
    private _catalogsService: CatalogsService,
    private _dummyService: DummyService,
    private _activatedRoute: ActivatedRoute
  ) {
    this.TEXTS = TextConstants;
    this.initForm();
    this.minDate = moment(new Date()).format('YYYY-MM-DD');
    this.getCatalogs();
    let idRegulatory =this._activatedRoute.snapshot.paramMap.get('id');
    if(idRegulatory) {
      this.showActions = false;
      this.getRegulatoryById(idRegulatory);
    }
  }

  initForm() {
    this.form = this._formBuilder.group({
      subject: ['', [Validators.required, Validators.minLength(3)]],
      direction: ['', [Validators.required, Validators.minLength(3)]],
      name: ['', [Validators.required, Validators.minLength(3)]],
      subjectRegulation: ['', [Validators.required, Validators.minLength(3)]],
      problem: ['', [Validators.required, Validators.minLength(3)]],
      justify: ['', [Validators.required, Validators.minLength(3)]],
      presentationDate: ['', [Validators.required, Validators.minLength(3)]],
      costs: ['', [Validators.required]],
    });
    this.presentationDate?.disable();
  }

  get subject() {
    return this.form.get('subject');
  }

  get direction() {
    return this.form.get('direction');
  }

  get name() {
    return this.form.get('name');
  }

  get subjectRegulation() {
    return this.form.get('subjectRegulation');
  }

  get problem() {
    return this.form.get('problem');
  }

  get justify() {
    return this.form.get('justify');
  }

  get presentationDate() {
    return this.form.get('presentationDate');
  }

  get costs() {
    return this.form.get('costs');
  }

  getCatalogs() {
    this._catalogsService.getCatalogs().then(res => {
      this.subjects = res?.data.find(f =>  f.catalogName === 'OBLIGATED_SUBJECT');
      this.directions = res?.data.find(f =>  f.catalogName === 'DIRECTIONS');
    });
  }

  goTo(path: string) {
    this._router.navigateByUrl(path);
  }

  create() {
    console.log(this.form.value);
    this.goTo('regulatory/index');
  }

  getRegulatoryById(id: string) {
    this._dummyService.getDummieOcr('regulatoryexist.json').then(res => {
      this.name?.setValue(res.data.name);
      this.subjectRegulation?.setValue(res.data.subjectRegulation);
      this.problem?.setValue(res.data.problem);
      this.justify?.setValue(res.data.justify);
      this.subject?.setValue(res.data.subject);
      this.direction?.setValue(res.data.direction);

      this.name?.disable();
      this.subjectRegulation?.disable();
      this.problem?.disable();
      this.justify?.disable();
      this.subject?.disable();
      this.direction?.disable();
      this.costs?.enable();

    });
  }

  compareValues(option: any, value: any) {
    return option.id === value;
  }
}
