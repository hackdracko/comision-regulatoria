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
  public directions: CatalogsResponseModel | undefined;
  public showActions: boolean = true;
  public showExencion: boolean = false;

  constructor(
    private _formBuilder: FormBuilder,
    private _dialog: MatDialog,
    private _router: Router,
    private _catalogsService: CatalogsService,
    private _dummyService: DummyService,
    private _agendaService: AgendaService,
    private _sessionService: SessionService,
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
      this.directions = res?.data.find(f =>  f.catalogName === 'DIRECTIONS');
    });
  }

  goTo(path: string) {
    this._router.navigateByUrl(path);
  }

  save(isComplete: boolean) {
    this.presentationDate?.enable();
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

  getRegulatoryById(id: string) {
    this._dummyService.getDummieOcr('regulatoryexist.json').then(res => {
      this.nameRegulatoryProposal?.setValue(res.data.name);
      this.regulationMatter?.setValue(res.data.subjectRegulation);
      this.problem?.setValue(res.data.problem);
      this.justificationProposal?.setValue(res.data.justify);
      this.idObligatedSubject?.setValue(res.data.subject);
      this.idDirection?.setValue(res.data.direction);

      this.nameRegulatoryProposal?.disable();
      this.regulationMatter?.disable();
      this.problem?.disable();
      this.justificationProposal?.disable();
      this.idObligatedSubject?.disable();
      this.idDirection?.disable();

    });
  }

  compareValues(option: any, value: any) {
    return option.id === value;
  }
}
