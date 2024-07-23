import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { SessionService } from 'src/app/_services/session.service';
import { AgendaService } from 'src/app/_services/agenda.service';
import { CostsARequestModel } from 'src/app/_models/costs-ar-request.model';
import { MessageComponent } from 'src/app/common/message/message.component';
import { RequestDetailResponseModel } from 'src/app/_models/requests-detail.response.model';
import { Router } from '@angular/router';
import { AngularEditorConfig } from '@kolkov/angular-editor';

@Component({
  selector: 'app-view',
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.scss']
})
export class ViewComponent {
  public form: FormGroup | any;
  public TEXTS: any;
  public showActions: boolean = true;
  public showExencion: boolean = false;
  public showExante: boolean = false;
  public showDictamen: boolean = false;
  public dataRequest: RequestDetailResponseModel | any;
  private _idRequest: string | null;
  public hasCosts: number | any;
  public isCorrect!: number;
  public observation: string | undefined;
  public dictum: string | undefined;

  constructor(
    private _dialog: MatDialog,
    private _router: Router,
    private _sessionService: SessionService,
    private _agendaService: AgendaService
  ) {
    this.TEXTS = TextConstants;
    this.hasCosts = 0;
  }

  config: AngularEditorConfig = {
    editable: true,
    spellcheck: true,
    height: '15rem',
    minHeight: '5rem',
    placeholder: 'Dictamen',
    translate: 'yes',
    defaultParagraphSeparator: 'p',
    defaultFontName: 'Arial',
    toolbarHiddenButtons: [
      ['insertImage', 'insertVideo', 'link', 'unlink', 'toggleEditorMode']
      ],
    customClasses: [
      {
        name: "quote",
        class: "quote",
      },
      {
        name: 'redText',
        class: 'redText'
      },
      {
        name: "titleText",
        class: "titleText",
        tag: "h1",
      },
    ]
  };

  goTo(path: string) {
    this._router.navigateByUrl(path);
  }

  create() {
    const data: CostsARequestModel = {
      idRequest: this._idRequest,
      idAuthor: this._sessionService.getUser().idUser,
      hasCosts: this.hasCosts
    }
    this._agendaService.costsAR(data).then(res => {
      this.successMessage();
    });
  }

  saveCorrect() {
    let data = {
      "idRequest": this._idRequest,
      "observations": this.observation,
      "dictum": this.dictum,
      "isCorrectInformation": this.isCorrect === 1 ? true : false,
      "idAuthor": this._sessionService.getUser().idUser
    }
    this._agendaService.evaluateInformation(data).then(res => {
      if(res.success) {
        this.successMessage();
      }
    });
  }

  getEventForm($value: FormBuilder | any) {
    this.form = $value;
  }

  getDataRequest($value: RequestDetailResponseModel) {
    this._idRequest = $value.idRequest;
    this.dataRequest = $value;
    this.showDictamen = $value.hasCosts === null ? false : ($value.hasCosts === 1 ? true : false);
    this.showExencion = $value.hasCosts === null ? false : ($value.hasCosts === 2 ? true : false);
    this.showExante = $value.exanteFormatData === null ? false : ($value.hasCosts === 3 ? true : false);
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
