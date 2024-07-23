import { Component, Output, EventEmitter, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { CatalogsResponseModel } from 'src/app/_models/catalogs-response.model';
import { RequestDetailResponseModel } from 'src/app/_models/requests-detail.response.model';
import { CatalogsService } from 'src/app/_services/catalogs.service';
import { SessionService } from 'src/app/_services/session.service';

@Component({
  selector: 'app-form-exante',
  templateUrl: './form-exante.component.html',
  styleUrls: ['./form-exante.component.scss']
})
export class FormExanteComponent {
  @Output() formEvent = new EventEmitter<any>();
  @Input() dataRequest: RequestDetailResponseModel | undefined;
  public form: FormGroup | any;
  public TEXTS: any;
  public typeRegulations: CatalogsResponseModel | undefined;
  public typeActions: CatalogsResponseModel | undefined;
  public typeValidities: CatalogsResponseModel | undefined;
  public typePresentations: CatalogsResponseModel | undefined;
  public typeFictionals: CatalogsResponseModel | undefined;
  public hasObservations: boolean = false;

  constructor(
    private _formBuilder: FormBuilder,
    private _sessionService: SessionService,
    private _catalogsService: CatalogsService
  ) {
    this.TEXTS = TextConstants;
    this.initForm();
    this.getCatalogs();
    this.getCatalogsExante();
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

      describeGeneralObjectives: ['', [Validators.required, Validators.minLength(3)]],
      describeProblematicOrigin: ['', [Validators.required, Validators.minLength(3)]],
      solveProblemRaised: ['', [Validators.required, Validators.minLength(3)]],
      describeRegulatoryAlternatives: ['', [Validators.required, Validators.minLength(3)]],
      legalProvisionsInForce: ['', [Validators.required, Validators.minLength(3)]],
      alternativeConsideredEstimateCosts: ['', [Validators.required, Validators.minLength(3)]],
      justifyReasonsBestOption: ['', [Validators.required, Validators.minLength(3)]],
      problemRegulatedOtherStates: ['', [Validators.required, Validators.minLength(3)]],

      idRegulatoryProposalProceduresAction: ['', [Validators.required, Validators.minLength(3)]],
      nameProcedure: ['', [Validators.required, Validators.minLength(3)]],
      idValidity: ['', [Validators.required, Validators.minLength(3)]],
      idTypePresentation: ['', [Validators.required, Validators.minLength(3)]],
      requirements: ['', [Validators.required, Validators.minLength(3)]],
      idFictional: ['', [Validators.required, Validators.minLength(3)]],
      idResponsePeriod: ['', [Validators.required, Validators.minLength(3)]],
      populationImpacted: ['', [Validators.required, Validators.minLength(3)]],
      legalBasis: ['', [Validators.required, Validators.minLength(3)]],
      applicableArticles: ['', [Validators.required, Validators.minLength(3)]],
      idRegulatoryObligationsAction: ['', [Validators.required, Validators.minLength(3)]],
      nameObligation: ['', [Validators.required, Validators.minLength(3)]],
      articleApplicable: ['', [Validators.required, Validators.minLength(3)]],
      justification: ['', [Validators.required, Validators.minLength(3)]],

      indicateSectorOrGroup: ['', [Validators.required, Validators.minLength(3)]],
      costsAdministrativeActivity: ['', [Validators.required, Validators.minLength(3)]],
      directEconomicCosts: ['', [Validators.required, Validators.minLength(3)]],
      indirectEconomicCosts: ['', [Validators.required, Validators.minLength(3)]],
      provideCostEstimate: ['', [Validators.required, Validators.minLength(3)]],
      generallyDescribeCosts: ['', [Validators.required, Validators.minLength(3)]],

      indicateSectorBenefits : ['', [Validators.required, Validators.minLength(3)]],
      monetizedProfitEstimate: ['', [Validators.required, Validators.minLength(3)]],
      describeBenefitsInvolved: ['', [Validators.required, Validators.minLength(3)]],
      indicateUnitBenefits: ['', [Validators.required, Validators.minLength(3)]],
      totalMonetizedCosts: ['', [Validators.required, Validators.minLength(3)]],
      generallyDescribeBenefits: ['', [Validators.required, Validators.minLength(3)]],

      includePublicResources: ['', [Validators.required, Validators.minLength(3)]],
      describeWhichAchievementRegulation: ['', [Validators.required, Validators.minLength(3)]],

      partiesConsulted: ['', [Validators.required, Validators.minLength(3)]],
      indicateMechanismsWereUsed: ['', [Validators.required, Validators.minLength(3)]],
      nameIndividualsGroup: ['', [Validators.required, Validators.minLength(3)]],
      indicateProposalsIncluded: ['', [Validators.required, Validators.minLength(3)]],

    });
    this.formOnChanges();
  }

  ngOnChanges(changes: any) {
    if (changes.dataRequest.currentValue) {
      this.hasObservations = this.dataRequest?.exanteFormatData.observations ? true : false; 
      if(this.dataRequest?.requestStatus?.name === 'INTEGRATED_FORMAT' || this.dataRequest?.requestStatus?.name === 'INCOMPLETE_FORMAT' || this.dataRequest?.requestStatus?.name === 'FORMAT_WITH_OBSERVATIONS' || this.dataRequest?.requestStatus?.name === 'READY_FOR_OPINION' || this.dataRequest?.requestStatus?.name === 'APPROVED_OPINION' || this.dataRequest?.requestStatus?.name === 'FINISHED') {
        this.fillForm(changes.dataRequest.currentValue.exanteFormatData);
      }
    }
  }

  formOnChanges(): void {
    this.form.valueChanges.subscribe(() => {
      this.formEvent.emit(this.form);
    })
  }

  fillForm(dataForm: any) {
    Object.entries(dataForm).forEach(
      ([key, value]) => {
        try {
          this.form.get(key).setValue(value);
        } catch {
          switch (key) {
            case 'typeRegulation':
              this.idTypeRegulation?.setValue(value);
              break;

            case 'regulatoryProposalProceduresAction':
              this.idRegulatoryProposalProceduresAction?.setValue(value);
              break;

            case 'validity':
              this.idValidity?.setValue(value);
              break;

            case 'typePresentation':
              this.idTypePresentation?.setValue(value);
              break;

            case 'fictional':
              this.idFictional?.setValue(value);
              break;

            case 'responsePeriod':
              this.idResponsePeriod?.setValue(value);
              break;

            case 'regulatoryObligationsAction':
              this.idRegulatoryObligationsAction?.setValue(value);
              break;

            default:
              console.info(`Data exist but "${key}" field is not necessary for the form`);
              break;
          }
        }
      }
    );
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

  get describeGeneralObjectives() {
    return this.form.get('describeGeneralObjectives');
  }

  get describeProblematicOrigin() {
    return this.form.get('describeProblematicOrigin');
  }

  get solveProblemRaised() {
    return this.form.get('solveProblemRaised');
  }

  get describeRegulatoryAlternatives() {
    return this.form.get('describeRegulatoryAlternatives');
  }

  get legalProvisionsInForce() {
    return this.form.get('legalProvisionsInForce');
  }

  get alternativeConsideredEstimateCosts() {
    return this.form.get('alternativeConsideredEstimateCosts');
  }

  get justifyReasonsBestOption() {
    return this.form.get('justifyReasonsBestOption');
  }

  get problemRegulatedOtherStates() {
    return this.form.get('problemRegulatedOtherStates');
  }

  get idRegulatoryProposalProceduresAction() {
    return this.form.get('idRegulatoryProposalProceduresAction');
  }

  get nameProcedure() {
    return this.form.get('nameProcedure');
  }

  get idValidity() {
    return this.form.get('idValidity');
  }

  get idTypePresentation() {
    return this.form.get('idTypePresentation');
  }

  get requirements() {
    return this.form.get('requirements');
  }

  get idFictional() {
    return this.form.get('idFictional');
  }

  get idResponsePeriod() {
    return this.form.get('idResponsePeriod');
  }

  get populationImpacted() {
    return this.form.get('populationImpacted');
  }

  get legalBasis() {
    return this.form.get('legalBasis');
  }

  get applicableArticles() {
    return this.form.get('applicableArticles');
  }

  get idRegulatoryObligationsAction() {
    return this.form.get('idRegulatoryObligationsAction');
  }

  get nameObligation() {
    return this.form.get('nameObligation');
  }

  get articleApplicable() {
    return this.form.get('articleApplicable');
  }

  get justification() {
    return this.form.get('justification');
  }

  get indicateSectorOrGroup() {
    return this.form.get('indicateSectorOrGroup');
  }

  get costsAdministrativeActivity() {
    return this.form.get('costsAdministrativeActivity');
  }

  get directEconomicCosts() {
    return this.form.get('directEconomicCosts');
  }

  get indirectEconomicCosts() {
    return this.form.get('indirectEconomicCosts');
  }

  get provideCostEstimate() {
    return this.form.get('provideCostEstimate');
  }

  get generallyDescribeCosts() {
    return this.form.get('generallyDescribeCosts');
  }

  get indicateSectorBenefits() {
    return this.form.get('indicateSectorBenefits');
  }

  get monetizedProfitEstimate() {
    return this.form.get('monetizedProfitEstimate');
  }

  get describeBenefitsInvolved() {
    return this.form.get('describeBenefitsInvolved');
  }

  get indicateUnitBenefits() {
    return this.form.get('indicateUnitBenefits');
  }

  get totalMonetizedCosts() {
    return this.form.get('totalMonetizedCosts');
  }

  get generallyDescribeBenefits() {
    return this.form.get('generallyDescribeBenefits');
  }

  get includePublicResources() {
    return this.form.get('includePublicResources');
  }

  get describeWhichAchievementRegulation() {
    return this.form.get('describeWhichAchievementRegulation');
  }

  get partiesConsulted() {
    return this.form.get('partiesConsulted');
  }

  get indicateMechanismsWereUsed() {
    return this.form.get('indicateMechanismsWereUsed');
  }

  get nameIndividualsGroup() {
    return this.form.get('nameIndividualsGroup');
  }

  get indicateProposalsIncluded() {
    return this.form.get('indicateProposalsIncluded');
  }

  getCatalogs() {
    this._catalogsService.getCatalogsExemption().then(res => {
      this.typeRegulations = res?.data.find(f =>  f.catalogName === 'TYPE_REGULATIONS');
    });
  }

  getCatalogsExante() {
    this._catalogsService.getCatalogsExante().then(res => {
      this.typeActions = res?.data.find(f =>  f.catalogName === 'ACTIONS');
      this.typeValidities = res?.data.find(f =>  f.catalogName === 'VALIDITIES');
      this.typePresentations = res?.data.find(f =>  f.catalogName === 'TYPE_PRESENTATIONS');
      this.typeFictionals = res?.data.find(f =>  f.catalogName === 'FICTIONALS');
    });
  }

  compareValues(option: any, value: any) {
    return option.id === value.id;
  }

}
