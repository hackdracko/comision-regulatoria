import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import * as moment from 'moment';
import { CatalogsElementsResponseModel, CatalogsResponseModel } from 'src/app/_models/catalogs-response.model';
import { AgendaService } from 'src/app/_services/agenda.service';
import { SessionService } from 'src/app/_services/session.service';
import { RequestDetailResponseModel } from 'src/app/_models/requests-detail.response.model';

@Component({
  selector: 'app-form-agenda',
  templateUrl: './form-agenda.component.html',
  styleUrls: ['./form-agenda.component.scss']
})
export class FormAgendaComponent {
  @Output() formEvent = new EventEmitter<any>();
  @Output() dataRequest = new EventEmitter<RequestDetailResponseModel>();
  public form: FormGroup;
  public enableDatepicker: Boolean = false;
  public TEXTS: any;
  public minDate: any;
  public subject: CatalogsElementsResponseModel | undefined;
  public direction: CatalogsElementsResponseModel | undefined;
  public showExencion: boolean = false;
  private _idRequest: string | undefined;

  constructor(
    private _formBuilder: FormBuilder,
    private _router: Router,
    private _agendaService: AgendaService,
    private _sessionService: SessionService,
    private _activatedRoute: ActivatedRoute
  ) {
    console.log('FormAgendaComponent');
    this.TEXTS = TextConstants;
    this.initForm();
    this.minDate = moment(new Date()).format('YYYY-MM-DD');
    this._idRequest = this._activatedRoute.snapshot.paramMap.get('id')!;
    if(this._idRequest) {
      this.getRequesDetails(this._idRequest);
    }
  }

  initForm() {
    this.form = this._formBuilder.group({
      nameRegulatoryProposal: ['', [Validators.required, Validators.minLength(3)]],
      regulationMatter: ['', [Validators.required, Validators.minLength(3)]],
      problem: ['', [Validators.required, Validators.minLength(3)]],
      justificationProposal: ['', [Validators.required, Validators.minLength(3)]],
      presentationDate: [new Date(), [Validators.required]]
    });
    this.presentationDate?.disable();
    this.formOnChanges();
  }

  formOnChanges(): void {
    this.form.valueChanges.subscribe(val => {
      if(this.form.valid) this.form.value.presentationDate = this.presentationDate?.value;
      this.formEvent.emit(this.form);
    })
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
        let isComplete = res?.data?.isComplete;
        this.dataRequest.emit(res.data);
        this.showExencion = res?.data?.hasCosts === null ? false : (res?.data?.hasCosts ? false : true);
        this.subject = res?.data?.obligatedSubject;
        this.direction = res?.data?.direction;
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
        if (isComplete) {
          this.nameRegulatoryProposal?.disable();
          this.regulationMatter?.disable();
          this.problem?.disable();
          this.justificationProposal?.disable(); 
        }
      }

    });
  }

  compareValues(option: any, value: any) {
    return option.id === value.id;
  }

  filterMonths = (m: Date | null): boolean => {
    const month = (m || new Date()).getMonth();
    return month !== 5 && month !== 6 && month !== 7 && month !== 8 && month !== 9 && month !== 10;
  };
}
