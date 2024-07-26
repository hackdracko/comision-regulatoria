import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import * as moment from 'moment';
import { CatalogsElementsResponseModel } from 'src/app/_models/catalogs-response.model';
import { AgendaService } from 'src/app/_services/agenda.service';
import { SessionService } from 'src/app/_services/session.service';
import { RequestDetailResponseModel } from 'src/app/_models/requests-detail.response.model';
import { AuthService } from 'src/app/_services/auth.service';

@Component({
  selector: 'app-form-agenda',
  templateUrl: './form-agenda.component.html',
  styleUrls: ['./form-agenda.component.scss']
})
export class FormAgendaComponent {
  @Output() formEvent = new EventEmitter<any>();
  @Output() dataRequest = new EventEmitter<RequestDetailResponseModel>();
  public form: FormGroup | any;
  public enableDatepicker: Boolean = false;
  public TEXTS: any;
  public minDate: any;
  public subject: CatalogsElementsResponseModel | undefined;
  public direction: CatalogsElementsResponseModel | undefined;
  public showExencion: boolean = false;
  private _idRequest: string | undefined;
  public showCalendar: boolean | undefined = false;
  public forceCalendar: boolean | undefined = false;

  constructor(
    private _formBuilder: FormBuilder,
    private _agendaService: AgendaService,
    private _authService: AuthService,
    private _sessionService: SessionService,
    private _activatedRoute: ActivatedRoute
  ) {
    console.log('FormAgendaComponent');
    this.TEXTS = TextConstants;
    this.initForm();
    this.getParams();
    this.minDate = moment(new Date()).format('YYYY-MM-DD');
    this._idRequest = this._activatedRoute.snapshot.paramMap.get('id')!;
    if(this._idRequest) {
      this.getRequesDetails(this._idRequest);
    }
  }

  initForm() {
    this.form = this._formBuilder.group({
      hasRegulatoryProposalsPresent: [''],
      nameRegulatoryProposal: ['', [Validators.required, Validators.minLength(3)]],
      regulationMatter: ['', [Validators.required, Validators.minLength(3)]],
      regulationCreationModification: ['', [Validators.required]],
      problem: ['', [Validators.required, Validators.minLength(3)]],
      justificationProposal: ['', [Validators.required, Validators.minLength(3)]],
      presentationDate: [new Date()]
    });
    this.presentationDate?.disable();
    this.checkIsExtemporaneus();
    this.formOnChanges();
  }

  changeFormValidators() {
    if (this.hasRegulatoryProposalsPresent.value) {
      this.nameRegulatoryProposal.setValidators([Validators.required]);
      this.nameRegulatoryProposal.updateValueAndValidity();
      this.regulationMatter.setValidators([Validators.required, Validators.minLength(3)]);
      this.regulationMatter.updateValueAndValidity();
      this.regulationMatter.setValidators([Validators.required, Validators.minLength(3)]);
      this.regulationMatter.updateValueAndValidity();
      this.regulationCreationModification.setValidators([Validators.required]);
      this.regulationCreationModification.updateValueAndValidity();
      this.problem.setValidators([Validators.required, Validators.minLength(3)]);
      this.problem.updateValueAndValidity();
      this.justificationProposal.setValidators([Validators.required, Validators.minLength(3)]);
      this.justificationProposal.updateValueAndValidity();
      this.presentationDate.setValidators([Validators.required]);
      this.presentationDate.updateValueAndValidity();
    } else {
      this.nameRegulatoryProposal.setValidators([]);
      this.nameRegulatoryProposal.updateValueAndValidity();
      this.regulationMatter.setValidators([]);
      this.regulationMatter.updateValueAndValidity();
      this.regulationMatter.setValidators([]);
      this.regulationMatter.updateValueAndValidity();
      this.regulationCreationModification.setValidators([]);
      this.regulationCreationModification.updateValueAndValidity();
      this.problem.setValidators([]);
      this.problem.updateValueAndValidity();
      this.justificationProposal.setValidators([]);
      this.justificationProposal.updateValueAndValidity();
      this.presentationDate.setValidators([]);
      this.presentationDate.updateValueAndValidity();
    }
  }

  getParams() {
    this._authService.getParams('IS_FLAG_FORCE').then(res => {
      this.forceCalendar = res?.data;
      if(this.forceCalendar) {
        this.showCalendar = true;
        this.hasRegulatoryProposalsPresent.addValidators([Validators.required]);
        this.presentationDate.addValidators(Validators.required);
      }
    });
  }

  formOnChanges(): void {
    this.form.valueChanges.subscribe(() => {
      if(this.form.valid) this.form.value.presentationDate = this.presentationDate?.value;
      this.formEvent.emit(this.form);
    })
  }

  checkIsExtemporaneus() {
    let dateServer = this._sessionService.getUser().serverDate;
    dateServer = dateServer.split("-");
    let month = +dateServer[1];
    this.showCalendar = (month === 5 || month === 11) ? true : false;
    this.showCalendar = this.forceCalendar;
    if(this.showCalendar) {
      this.presentationDate.addValidators(Validators.required);
    }
  }

  get hasRegulatoryProposalsPresent() {
    return this.form.get('hasRegulatoryProposalsPresent');
  }

  get nameRegulatoryProposal() {
    return this.form.get('nameRegulatoryProposal');
  }

  get regulationMatter() {
    return this.form.get('regulationMatter');
  }

  get regulationCreationModification() {
    return this.form.get('regulationCreationModification');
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

  getRequesDetails(id: string) {
    this._agendaService.getRequesDetails(id, this._sessionService.getUser().idUser).then(res => {
      if (res?.success) {
        let isComplete = res?.data?.isComplete;
        this.dataRequest.emit(res.data);
        if (res?.data?.hasRegulatoryProposalsPresent != null) {
          this.showCalendar = true;
          this.hasRegulatoryProposalsPresent?.setValue(res?.data?.hasRegulatoryProposalsPresent);
        } else {
          this.forceCalendar = false;
          this.showCalendar = false;
        }
        this.showExencion = res?.data?.hasCosts === null ? false : (res?.data?.hasCosts ? false : true);
        this.subject = res?.data?.obligatedSubject;
        this.direction = res?.data?.direction;
        this.nameRegulatoryProposal?.setValue(res?.data?.nameRegulatoryProposal);
        this.regulationMatter?.setValue(res?.data?.regulationMatter);
        this.regulationCreationModification?.setValue(res?.data?.regulationCreationModification);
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
        if (isComplete) {
          this.hasRegulatoryProposalsPresent?.disable();
          this.nameRegulatoryProposal?.disable();
          this.regulationMatter?.disable();
          this.regulationCreationModification?.disable();
          this.problem?.disable();
          this.justificationProposal?.disable(); 
        }
      }

    });
  }

  compareValues(option: any, value: any) {
    return option.id === value.id;
  }

  filterDate = (date: Date | null): boolean => {
    const day = (date || new Date()).getDate();
    const month = (date || new Date()).getMonth();
    const year = (date || new Date()).getFullYear();
    return ((day === 1 || day === 2 || day === 3 || day === 4 || day === 5) && (month === 4 || month === 10) && year === 2024);
  };

  checkValidationProposalPresent() {
    let flag = true;
    if(this.forceCalendar || this.showCalendar) {
      if(!this.hasRegulatoryProposalsPresent.value) {
        flag = false;
      }
    }
    return flag;

  }
}
