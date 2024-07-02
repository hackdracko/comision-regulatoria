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
  selector: 'app-form-dictamen',
  templateUrl: './form-dictamen.component.html',
  styleUrls: ['./form-dictamen.component.scss']
})
export class FormDictamenComponent {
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
      nameRegulatoryProposal: ['', [Validators.required, Validators.minLength(3)]],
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

      beneficiarySelectionCriteriaInstitutions: ['', [Validators.required, Validators.minLength(3)]],
      fullDescriptionMechanism: ['', [Validators.required, Validators.minLength(3)]],
      textualSpecificationAllProcedures: ['', [Validators.required, Validators.minLength(3)]],
      giveRightMakeRequest: ['', [Validators.required, Validators.minLength(3)]],
      meansCarryOutRequest: ['', [Validators.required, Validators.minLength(3)]],
      necessaryAnnexedDocuments: ['', [Validators.required, Validators.minLength(3)]],
      definitionSupposedBeneficiary: ['', [Validators.required, Validators.minLength(3)]],
      specificationAdministrativeUnits: ['', [Validators.required, Validators.minLength(3)]],
      consultedPartiesGroupsInvolved: ['', [Validators.required]],
      indicateMechanismsUsedCarry: ['', [Validators.required, Validators.minLength(3)]],
      indicateNameIndividuals: ['', [Validators.required, Validators.minLength(3)]],
      proposalsIncludedRegulation: ['', [Validators.required, Validators.minLength(3)]],
    });
    this.formOnChanges();
  }

  ngOnChanges(changes: any) {
    if (changes.dataRequest.currentValue) {
      this.hasObservations = this.dataRequest?.regulatoryOpinionFormatData?.observations ? true : false; 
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
    this.idTypeRegulation?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.typeRegulation);
    this.otherTypeRegulation?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.otherTypeRegulation);
    this.hasHistory?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.hasHistory);
    this.nameAntecedentRegulation?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.nameAntecedentRegulation);
    this.reductionPublicConsultation?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.reductionPublicConsultation);
    this.justifyReductionRequest?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.justifyReductionRequest);
    this.legalBasisAr?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.legalBasisAr);
    this.nameRegulatoryProposal?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.nameRegulatoryProposal);
    this.editorAR?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.editorAR);
    this.projectOperatingArea?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.projectOperatingArea);
    this.operatingAreaPhone?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.operatingAreaPhone);
    this.operatingAreaCellphone?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.operatingAreaCellphone);
    this.operatingAreaEmail?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.operatingAreaEmail);
    this.beneficiarySelectionCriteriaInstitutions?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.beneficiarySelectionCriteriaInstitutions);
    this.fullDescriptionMechanism?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.fullDescriptionMechanism);
    this.textualSpecificationAllProcedures?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.textualSpecificationAllProcedures);
    this.giveRightMakeRequest?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.giveRightMakeRequest);
    this.meansCarryOutRequest?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.meansCarryOutRequest);
    this.necessaryAnnexedDocuments?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.necessaryAnnexedDocuments);
    this.definitionSupposedBeneficiary?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.definitionSupposedBeneficiary);
    this.specificationAdministrativeUnits?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.specificationAdministrativeUnits);
    this.consultedPartiesGroupsInvolved?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.consultedPartiesGroupsInvolved);
    this.indicateMechanismsUsedCarry?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.indicateMechanismsUsedCarry);
    this.indicateNameIndividuals?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.indicateNameIndividuals);
    this.proposalsIncludedRegulation?.setValue(this.dataRequest?.regulatoryOpinionFormatData?.proposalsIncludedRegulation);

    if(this.dataRequest?.requestStatus?.name === 'INTEGRATED_FORMAT' || this.dataRequest?.requestStatus?.name === 'READY_FOR_OPINION' || this.dataRequest?.requestStatus?.name === 'APPROVED_OPINION' || this.dataRequest?.requestStatus?.name === 'FINISHED') {
      this.form.disable();
    }
    if(this._sessionService.getUser().role.name === 'SUPERVISOR') {
      this.form.disable();
    }
  }

  get nameRegulatoryProposal() {
    return this.form.get('nameRegulatoryProposal');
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

  get beneficiarySelectionCriteriaInstitutions() {
    return this.form.get('beneficiarySelectionCriteriaInstitutions');
  }

  get fullDescriptionMechanism() {
    return this.form.get('fullDescriptionMechanism');
  }

  get textualSpecificationAllProcedures() {
    return this.form.get('textualSpecificationAllProcedures');
  }

  get giveRightMakeRequest() {
    return this.form.get('giveRightMakeRequest');
  }

  get meansCarryOutRequest() {
    return this.form.get('meansCarryOutRequest');
  }

  get necessaryAnnexedDocuments() {
    return this.form.get('necessaryAnnexedDocuments');
  }

  get definitionSupposedBeneficiary() {
    return this.form.get('definitionSupposedBeneficiary');
  }

  get specificationAdministrativeUnits() {
    return this.form.get('specificationAdministrativeUnits');
  }

  get consultedPartiesGroupsInvolved() {
    return this.form.get('consultedPartiesGroupsInvolved');
  }

  get indicateMechanismsUsedCarry() {
    return this.form.get('indicateMechanismsUsedCarry');
  }

  get indicateNameIndividuals() {
    return this.form.get('indicateNameIndividuals');
  }

  get proposalsIncludedRegulation() {
    return this.form.get('proposalsIncludedRegulation');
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
    this._agendaService.saveDictumFormat(this.form.value).then(res => {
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
}
