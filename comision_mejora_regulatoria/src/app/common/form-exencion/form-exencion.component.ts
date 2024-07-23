import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import * as moment from 'moment';
import { CatalogsService } from 'src/app/_services/catalogs.service';
import { CatalogsResponseModel } from 'src/app/_models/catalogs-response.model';
import { AgendaService } from 'src/app/_services/agenda.service';
import { SessionService } from 'src/app/_services/session.service';
import { RequestDetailResponseModel } from 'src/app/_models/requests-detail.response.model';

@Component({
  selector: 'app-form-exencion',
  templateUrl: './form-exencion.component.html',
  styleUrls: ['./form-exencion.component.scss']
})
export class FormExencionComponent {
  @Output() formEvent = new EventEmitter<any>();
  @Input() dataRequest: RequestDetailResponseModel | undefined;
  public form: FormGroup | any;
  public enableDatepicker: Boolean = false;
  public TEXTS: any;
  public minDate: any;
  public typeRegulations: CatalogsResponseModel | undefined;
  public showActions: boolean = true;
  private _idRequest: string | undefined;
  public hasObservations: boolean = false;

  constructor(
    private _formBuilder: FormBuilder,
    private _sessionService: SessionService,
    private _agendaService: AgendaService,
    private _catalogsService: CatalogsService,
    private _activatedRoute: ActivatedRoute,
    private _router: Router
  ) {
    this.TEXTS = TextConstants;
    this.initForm();
    this.getCatalogs();
    this.minDate = moment(new Date()).format('YYYY-MM-DD');
    this._idRequest = this._activatedRoute.snapshot.paramMap.get('id')!;
  }

  initForm() {
    this.form = this._formBuilder.group({
      idTypeRegulation: ['', [Validators.required, Validators.minLength(3)]],
      otherTypeRegulation: ['', [Validators.minLength(3)]],
      hasHistory: ['', [Validators.required]],
      nameAntecedentRegulation: ['', [Validators.minLength(3)]],
      reductionPublicConsultation: ['', [Validators.required]],
      justifyReductionRequest: ['', [Validators.minLength(3)]],
      legalBasisAr: ['', [Validators.required, Validators.minLength(3)]],
      editorAR: ['', [Validators.required, Validators.minLength(3)]],
      projectOperatingArea: ['', [Validators.required, Validators.minLength(3)]],
      operatingAreaPhone: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]],
      operatingAreaCellphone: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(10)]],
      operatingAreaEmail: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      explainBrieflyAr: ['', [Validators.required, Validators.minLength(3)]],
      justifyReasonsNoCosts: ['', [Validators.required, Validators.minLength(3)]],
      createsNewObligations: ['', [Validators.required, Validators.minLength(3)]],
      modifyCreateProcedures: ['', [Validators.required, Validators.minLength(3)]],
      reducesRestrictsBenefits: ['', [Validators.required, Validators.minLength(3)]],
      establishesModifiesMethodologies: ['', [Validators.required, Validators.minLength(3)]],
      attachElectronicVersions: ['', [Validators.required, Validators.minLength(3)]]
    });
    this.formOnChanges();
  }

  ngOnChanges(changes: any) {
    if (changes.dataRequest.currentValue) {
      this.hasObservations = this.dataRequest?.exemptionFormatData?.observations ? true : false; 
      if(this.dataRequest?.requestStatus?.name === 'INTEGRATED_FORMAT' || this.dataRequest?.requestStatus?.name === 'INCOMPLETE_FORMAT' || this.dataRequest?.requestStatus?.name === 'FORMAT_WITH_OBSERVATIONS' || this.dataRequest?.requestStatus?.name === 'READY_FOR_OPINION' || this.dataRequest?.requestStatus?.name === 'APPROVED_OPINION' || this.dataRequest?.requestStatus?.name === 'FINISHED') {
        this.setValues();
      }
    }
  }

  formOnChanges(): void {
    this.form.valueChanges.subscribe(() => {
      this.formEvent.emit(this.form);
    })
  }

  setValues() {
    this.idTypeRegulation?.setValue(this.dataRequest?.exemptionFormatData?.typeRegulation);
    this.otherTypeRegulation?.setValue(this.dataRequest?.exemptionFormatData?.otherTypeRegulation);
    this.hasHistory?.setValue(this.dataRequest?.exemptionFormatData?.hasHistory);
    this.nameAntecedentRegulation?.setValue(this.dataRequest?.exemptionFormatData?.nameAntecedentRegulation);
    this.reductionPublicConsultation?.setValue(this.dataRequest?.exemptionFormatData?.reductionPublicConsultation);
    this.justifyReductionRequest?.setValue(this.dataRequest?.exemptionFormatData?.justifyReductionRequest);
    this.legalBasisAr?.setValue(this.dataRequest?.exemptionFormatData?.legalBasisAr);
    this.editorAR?.setValue(this.dataRequest?.exemptionFormatData?.editorAR);
    this.projectOperatingArea?.setValue(this.dataRequest?.exemptionFormatData?.projectOperatingArea);
    this.operatingAreaPhone?.setValue(this.dataRequest?.exemptionFormatData?.operatingAreaPhone);
    this.operatingAreaCellphone?.setValue(this.dataRequest?.exemptionFormatData?.operatingAreaCellphone);
    this.operatingAreaEmail?.setValue(this.dataRequest?.exemptionFormatData?.operatingAreaEmail);
    this.explainBrieflyAr?.setValue(this.dataRequest?.exemptionFormatData?.explainBrieflyAr);
    this.justifyReasonsNoCosts?.setValue(this.dataRequest?.exemptionFormatData?.justifyReasonsNoCosts);
    this.createsNewObligations?.setValue(this.dataRequest?.exemptionFormatData?.createsNewObligations);
    this.modifyCreateProcedures?.setValue(this.dataRequest?.exemptionFormatData?.modifyCreateProcedures);
    this.reducesRestrictsBenefits?.setValue(this.dataRequest?.exemptionFormatData?.reducesRestrictsBenefits);
    this.establishesModifiesMethodologies?.setValue(this.dataRequest?.exemptionFormatData?.establishesModifiesMethodologies);
    this.attachElectronicVersions?.setValue(this.dataRequest?.exemptionFormatData?.attachElectronicVersions);
    if(this.dataRequest?.requestStatus?.name === 'INTEGRATED_FORMAT' || this.dataRequest?.requestStatus?.name === 'READY_FOR_OPINION' || this.dataRequest?.requestStatus?.name === 'APPROVED_OPINION' || this.dataRequest?.requestStatus?.name === 'FINISHED') {
      this.form.disable();
    }
    if(this._sessionService.getUser().role.name === 'SUPERVISOR') {
      this.form.disable();
    }
  }

  get idTypeRegulation() {
    return this.form.get('idTypeRegulation');
  }

  get otherTypeRegulation() {
    return this.form.get('otherTypeRegulation');
  }

  get hasHistory() {
    return this.form.get('hasHistory');
  }

  get nameAntecedentRegulation() {
    return this.form.get('nameAntecedentRegulation');
  }

  get reductionPublicConsultation() {
    return this.form.get('reductionPublicConsultation');
  }

  get justifyReductionRequest() {
    return this.form.get('justifyReductionRequest');
  }

  get legalBasisAr() {
    return this.form.get('legalBasisAr');
  }

  get editorAR() {
    return this.form.get('editorAR');
  }

  get projectOperatingArea() {
    return this.form.get('projectOperatingArea');
  }

  get operatingAreaPhone() {
    return this.form.get('operatingAreaPhone');
  }

  get operatingAreaCellphone() {
    return this.form.get('operatingAreaCellphone');
  }

  get operatingAreaEmail() {
    return this.form.get('operatingAreaEmail');
  }

  get explainBrieflyAr() {
    return this.form.get('explainBrieflyAr');
  }

  get justifyReasonsNoCosts() {
    return this.form.get('justifyReasonsNoCosts');
  }

  get createsNewObligations() {
    return this.form.get('createsNewObligations');
  }

  get modifyCreateProcedures() {
    return this.form.get('modifyCreateProcedures');
  }

  get reducesRestrictsBenefits() {
    return this.form.get('reducesRestrictsBenefits');
  }

  get establishesModifiesMethodologies() {
    return this.form.get('establishesModifiesMethodologies');
  }

  get attachElectronicVersions() {
    return this.form.get('attachElectronicVersions');
  }

  getCatalogs() {
    this._catalogsService.getCatalogsExemption().then(res => {
      this.typeRegulations = res?.data.find(f =>  f.catalogName === 'TYPE_REGULATIONS');
    });
  }

  compareValues(option: any, value: any) {
    return option.id === value.id;
  }

  save(isComplete: boolean) {
    if(this._idRequest)  this.form.value.idRequest = this._idRequest;
    this.form.value.idTypeRegulation = this.form.value.idTypeRegulation.id;
    this.form.value.idAuthor = this._sessionService.getUser().idUser;
    this.form.value.isComplete = isComplete;
    this._agendaService.saveExencionFormat(this.form.value).then(res => {
      if(res.success) {
        //this.successMessage();
      }
    });
  }

  /*successMessage() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: 'Formato Exención',
      content: `La solicitud fue guardada correctamente.`,
      cancel: '',
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(res => {
      if(res){
        this.goTo('regulatory/index');
      }
    });
  }*/

  goTo(path: string) {
    this._router.navigateByUrl(path);
  }

  csvInputChange(fileInputEvent: any) {
    console.log(fileInputEvent.target.files[0]);
  }
}
