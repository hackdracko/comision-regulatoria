import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { TextConstants } from 'src/app/_constants/texts.contants';
import * as moment from 'moment';
import { CatalogsService } from 'src/app/_services/catalogs.service';
import { CatalogsElementsResponseModel, CatalogsResponseModel } from 'src/app/_models/catalogs-response.model';
import { SessionService } from 'src/app/_services/session.service';
import { AgendaService } from 'src/app/_services/agenda.service';
import { CostsARequestModel } from 'src/app/_models/costs-ar-request.model';
import { MessageComponent } from 'src/app/common/message/message.component';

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
  public directions: CatalogsElementsResponseModel[] | undefined;
  public showActions: boolean = true;
  private idRequest: string | null;
  private _currentDirection: CatalogsElementsResponseModel | undefined;

  constructor(
    private _formBuilder: FormBuilder,
    private _dialog: MatDialog,
    private _router: Router,
    private _sessionService: SessionService,
    private _catalogsService: CatalogsService,
    private _agendaService: AgendaService,
    private _activatedRoute: ActivatedRoute
  ) {
    this.TEXTS = TextConstants;
    this.initForm();
    this.minDate = moment(new Date()).format('YYYY-MM-DD');
    this.getCatalogs();
    this.idRequest = this._activatedRoute.snapshot.paramMap.get('id');
    if(this.idRequest) {
      this.showActions = false;
      this.getRequesDetails(this.idRequest);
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
      hasCosts: ['', [Validators.required]],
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

  get hasCosts() {
    return this.form.get('hasCosts');
  }

  getCatalogs() {
    this._catalogsService.getCatalogs().then(res => {
      this.subjects = res?.data.find(f =>  f.catalogName === 'OBLIGATED_SUBJECT');
    });
  }

  goTo(path: string) {
    this._router.navigateByUrl(path);
  }

  create() {
    console.log(this.form.value);
    const data: CostsARequestModel = {
      idRequest: this.idRequest,
      idAuthor: this._sessionService.getUser().idUser,
      hasCosts: this.form.value.hasCosts
    }
    this._agendaService.costsAR(data).then(res => {
      this.successMessage();
    });
  }

  getRequesDetails(id: string) {
    this._agendaService.getRequesDetails(id, this._sessionService.getUser().idUser).then(res => {
      if (res?.success) {
        this.idObligatedSubject?.setValue(res?.data?.obligatedSubject.id);
        this._currentDirection = res?.data?.direction;
        this.nameRegulatoryProposal?.setValue(res?.data?.nameRegulatoryProposal);
        this.regulationMatter?.setValue(res?.data?.regulationMatter);
        this.problem?.setValue(res?.data?.problem);
        this.justificationProposal?.setValue(res?.data?.justificationProposal);
        let presentationDate = res.data.presentationDate;
        let dateConvert = new Date();
        try {
          dateConvert = new Date(presentationDate);
        } catch{
          dateConvert = dateConvert;
        }
        this.presentationDate?.setValue(dateConvert);
        this.nameRegulatoryProposal?.disable();
        this.regulationMatter?.disable();
        this.problem?.disable();
        this.justificationProposal?.disable();
      }

    }).then(() => this.viewIdDirection() );
  }

  compareValues(option: any, value: any) {
    return option.id === value;
  }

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
      this._catalogsService.getCatalogDirections(idObligated).then(res => {
        if(res?.success) {
          this.directions = res.data;
        }
      }).then(() => {
          let filterDirection = this.directions?.find(f => f.id === this._currentDirection?.id);
          this.idDirection?.setValue(filterDirection?.id);
          this.idObligatedSubject?.disable();
          this.idDirection?.disable();
      });
    }
  }

  successMessage() {
    const contentMessage = `La solicitud ha sido enviada al enlace para su revisión`;
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: `Estatus solicitud`,
      content: contentMessage,
      cancel: '',
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      this.goTo('analyst/index');
    });
  }
}
