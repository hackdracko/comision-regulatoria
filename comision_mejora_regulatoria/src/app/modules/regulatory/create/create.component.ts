import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import * as moment from 'moment';
import { AgendaService } from 'src/app/_services/agenda.service';
import { SessionService } from 'src/app/_services/session.service';
import { RequestDetailResponseModel } from 'src/app/_models/requests-detail.response.model';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MessageComponent } from 'src/app/common/message/message.component';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.scss']
})
export class CreateComponent {
  public form: FormGroup | any;
  public formDictamen: FormGroup | any;
  public formExcencion: FormGroup | any;
  public formExante: FormGroup | any;
  public TEXTS: any;
  public showActions: boolean = false;
  public showActionsExencion: boolean = false;
  public showExencion: boolean = false;
  public showExante: boolean = false;
  public showDictamen: boolean = false;
  private _idRequest: string | undefined;
  public dataRequest: RequestDetailResponseModel | undefined;

  constructor(
    private _router: Router,
    private _agendaService: AgendaService,
    private _sessionService: SessionService,
    private _activatedRoute: ActivatedRoute,
    private _dialog: MatDialog
  ) {
    this.TEXTS = TextConstants;
    this._idRequest = this._activatedRoute.snapshot.paramMap.get('id')!;
    this.showActions = this._idRequest ? false : true;
  }

  save(isComplete: boolean) {
    if(this._idRequest)  this.form.value.idRequest = this._idRequest;
    this.form.value.idAuthor = this._sessionService.getUser().idUser;
    this.form.value.isComplete = isComplete;
    let date = this.form.value.presentationDate ? (moment(this.form.value.presentationDate)).format('YYYY-MM-DD') : '';
    if(this.form.value.hasOwnProperty('hasRegulatoryProposalsPresent')) {
      if (this.form.value.hasRegulatoryProposalsPresent) {let date = this.form.value.presentationDate ? (moment(this.form.value.presentationDate)).format('YYYY-MM-DD') : '';
        this.form.value.presentationDate = date;
      } else {
        if (this.form.value.hasRegulatoryProposalsPresent === ''){
          delete this.form.value.hasRegulatoryProposalsPresent;
          this.form.value.presentationDate = date;
        } else {
          delete this.form.value.regulationCreationModification;
          delete this.form.value.justificationProposal;
          delete this.form.value.nameRegulatoryProposal;
          delete this.form.value.presentationDate;
          delete this.form.value.problem;
          delete this.form.value.regulationMatter;
          this.form.value.idRequest = null;
        }
      }
    } else {let date = this.form.value.presentationDate ? (moment(this.form.value.presentationDate)).format('YYYY-MM-DD') : '';
      this.form.value.presentationDate = date;
    }
    this._agendaService.create(this.form.value).then(res => {
      if(res.success) {
        this.goTo('regulatory/index');
      }
    }).catch(e => {
      this.goTo('regulatory/index');
    });
  }

  saveDictum(isComplete: boolean) {
    if(this._idRequest)  this.formDictamen.value.idRequest = this._idRequest;
    this.formDictamen.value.idTypeRegulation = this.formDictamen.value.idTypeRegulation.id;
    this.formDictamen.value.idAuthor = this._sessionService.getUser().idUser;
    this.formDictamen.value.isComplete = isComplete;
    this._agendaService.saveDictumFormat(this.formDictamen.value).then(res => {
      if(res.success) {
        this.successMessageSaveExcencion();
      }
    });
  }

  saveExencion(isComplete: boolean) {
    if(this._idRequest)  this.formExcencion.value.idRequest = this._idRequest;
    this.formExcencion.value.idTypeRegulation = this.formExcencion.value.idTypeRegulation.id;
    this.formExcencion.value.idAuthor = this._sessionService.getUser().idUser;
    this.formExcencion.value.isComplete = isComplete;
    this._agendaService.saveExencionFormat(this.formExcencion.value).then(res => {
      if(res.success) {
        this.successMessageSaveExcencion();
      }
    });
  }

  saveExante(isComplete: boolean) {
    if(this._idRequest)  this.formExante.value.idRequest = this._idRequest;
    this.formExante.value.idTypeRegulation = this.formExante.value.idTypeRegulation ? this.formExante.value.idTypeRegulation.id : '';
    this.formExante.value.idRegulatoryProposalProceduresAction = this.formExante.value.idRegulatoryProposalProceduresAction ? this.formExante.value.idRegulatoryProposalProceduresAction.id : '';
    this.formExante.value.idValidity = this.formExante.value.idValidity ? this.formExante.value.idValidity.id : '';
    this.formExante.value.idTypePresentation = this.formExante.value.idTypePresentation ? this.formExante.value.idTypePresentation.id : '';
    this.formExante.value.idFictional = this.formExante.value.idFictional ? this.formExante.value.idFictional.id : '';
    this.formExante.value.idResponsePeriod = this.formExante.value.idResponsePeriod ? this.formExante.value.idResponsePeriod.id : '';
    this.formExante.value.idRegulatoryObligationsAction = this.formExante.value.idRegulatoryObligationsAction ? this.formExante.value.idRegulatoryObligationsAction.id : '';
    this.formExante.value.idAuthor = this._sessionService.getUser().idUser;
    this.formExante.value.isComplete = isComplete;
    this._agendaService.saveExanteFormat(this.formExante.value).then(res => {
      if(res.success) {
        this.successMessageSaveExcencion();
      }
    });
  }

  getEventForm($value: FormBuilder | any) {
    this.form = $value;
  }

  getEventFormDictamen($value: FormBuilder | any) {
    this.formDictamen = $value;
  }

  getEventFormExencion($value: FormBuilder | any) {
    this.formExcencion = $value;
  }

  getEventFormExante($value: FormBuilder | any) {
    this.formExante = $value;
  }

  getDataRequest($value: RequestDetailResponseModel) {
    this.dataRequest = $value;
    this.showActions = $value.isComplete ? false : true;
    this.showDictamen = $value.hasCosts === null ? false : ($value.hasCosts === 1 ? true : false);
    this.showExencion = $value.hasCosts === null ? false : ($value.hasCosts === 2 ? true : false);
    this.showExante = $value.exanteFormatData === null ? false : ($value.hasCosts === 3 ? true : false);
    this.showActionsExencion = $value.requestStatus?.name === 'REQUIRES_FORMATTING' || $value.requestStatus?.name === 'INCOMPLETE_FORMAT' || $value.requestStatus?.name === 'FORMAT_WITH_OBSERVATIONS' ? true : false;
  }

  goTo(path: string) {
    this._router.navigateByUrl(path);
  }

  successMessageSaveExcencion() {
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
  }
}
