import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { MessageComponent } from 'src/app/common/message/message.component';
import * as moment from 'moment';
import { CatalogsService } from 'src/app/_services/catalogs.service';
import { CatalogsElementsResponseModel, CatalogsResponseModel } from 'src/app/_models/catalogs-response.model';
import { AgendaService } from 'src/app/_services/agenda.service';
import { SessionService } from 'src/app/_services/session.service';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss']
})
export class CreateComponent {
  public form: FormGroup;
  public enableDatepicker: Boolean = false;
  public TEXTS: any;
  public minDate: any;
  public subjects: CatalogsResponseModel | undefined;
  public directions: CatalogsElementsResponseModel[] | undefined;
  public showActions: boolean = true;
  public showExencion: boolean = false;
  private _idRequest: string | undefined;
  private _currentDirection: CatalogsElementsResponseModel | undefined;

  constructor(
    private _formBuilder: FormBuilder,
    private _dialog: MatDialog,
    private _router: Router,
    private _catalogsService: CatalogsService,
    private _agendaService: AgendaService,
    private _sessionService: SessionService,
    private _activatedRoute: ActivatedRoute
  ) {
    this.TEXTS = TextConstants;
    this.initForm();
    this.minDate = moment(new Date()).format('YYYY-MM-DD');
    this.getCatalogs();
    this._idRequest = this._activatedRoute.snapshot.paramMap.get('id')!;
    if(this._idRequest) {
      this.showActions = false;
      this.getRequesDetails(this._idRequest);
    }
  }

  initForm() {
    this.form = this._formBuilder.group({
      idObligatedSubject: ['', [Validators.required, Validators.minLength(3)]],
      idDirection: ['', [Validators.required, Validators.minLength(3)]],
      nameRegulatoryProposal: ['', [Validators.required, Validators.minLength(3)]],
      regulationMatter: ['', [Validators.required, Validators.minLength(3)]],
      problem: ['', [Validators.required, Validators.minLength(3)]],
      justificationProposal: ['', [Validators.required, Validators.minLength(3)]],
      presentationDate: ['', [Validators.required, Validators.minLength(3)]],
    });
    this.presentationDate?.disable();
  }

  get idObligatedSubject() {
    return this.form.get('idObligatedSubject');
  }

  get idDirection() {
    return this.form.get('idDirection');
  }

  get nameRegulatoryProposal() {
    return this.form.get('nameRegulatoryProposal');
  }

  get regulationMatter() {
    return this.form.get('regulationMatter');
  }

  get problem() {
    return this.form.get('problem');
  }

  get justificationProposal() {
    return this.form.get('justificationProposal');
  }

  get presentationDate() {
    return this.form.get('presentationDate');
  }

  getCatalogs() {
    this._catalogsService.getCatalogs().then(res => {
      this.subjects = res?.data.find(f =>  f.catalogName === 'OBLIGATED_SUBJECT');
    });
  }

  goTo(path: string) {
    this._router.navigateByUrl(path);
  }

  save(isComplete: boolean) {
    this.presentationDate?.enable();
    if(this._idRequest)  this.form.value.idRequest = this._idRequest;
    this.form.value.idObligatedSubject = this.form.value.idObligatedSubject.id;
    this.form.value.idDirection = this.form.value.idDirection.id;
    this.form.value.idAuthor = this._sessionService.getUser().idUser;
    this.form.value.isComplete = isComplete;
    let date = this.form.value.presentationDate ? (moment(this.form.value.presentationDate)).format('YYYY-MM-DD') : '';
    this.form.value.presentationDate = date;
    console.log(this.form.value);
    this._agendaService.create(this.form.value).then(res => {
      if(res.success) {
        this.goTo('regulatory/index');
      }
    });
  }

  getRequesDetails(id: string) {
    this._agendaService.getRequesDetails(id, this._sessionService.getUser().idUser).then(res => {
      if (res?.success) {
        this.showExencion = res?.data?.hasCosts ? false : false;
        this.idObligatedSubject?.setValue(res?.data?.obligatedSubject);
        this._currentDirection = res?.data?.direction;
        this.idDirection?.setValue(res?.data?.direction);
        this.nameRegulatoryProposal?.setValue(res?.data?.nameRegulatoryProposal);
        this.regulationMatter?.setValue(res?.data?.regulationMatter);
        this.problem?.setValue(res?.data?.problem);
        this.justificationProposal?.setValue(res?.data?.justificationProposal);
        let presentationDate = res?.data?.presentationDate;
        let dateConvert = new Date();
        try {
          dateConvert = new Date(presentationDate);
        } catch{
          dateConvert = dateConvert;
        }
        this.presentationDate?.setValue(dateConvert);
        this.showActions = res?.data?.isComplete ? false : true;
        if (!this.showActions) {
          this.idObligatedSubject?.disable();
          this.idDirection?.disable();
          this.nameRegulatoryProposal?.disable();
          this.regulationMatter?.disable();
          this.problem?.disable();
          this.justificationProposal?.disable(); 
        }
      }

    }).then(() => this.viewIdDirection() );
  }

  compareValues(option: any, value: any) {
    return option.id === value.id;
  }

  filterMonths = (m: Date | null): boolean => {
    const month = (m || new Date()).getMonth();
    return month !== 5 && month !== 6 && month !== 7 && month !== 8 && month !== 9 && month !== 10;
  };

  setIdDirection() {
    let idObligated = this.idObligatedSubject?.value;
    this._catalogsService.getCatalogDirections(idObligated.id).then(res => {
      if(res?.success) {
        this.idDirection?.enable();
        this.directions = res.data;
      }
    });
  }

  viewIdDirection() {
    let idObligated = this.idObligatedSubject?.value;
    if(idObligated) {
      this._catalogsService.getCatalogDirections(idObligated.id).then(res => {
        if(res?.success) {
          this.directions = res.data;
        }
      }).then(() => {
          let filterDirection = this.directions?.find(f => f.id === this._currentDirection?.id);
          this.idDirection?.setValue(filterDirection);
      });
    }
  }
}
