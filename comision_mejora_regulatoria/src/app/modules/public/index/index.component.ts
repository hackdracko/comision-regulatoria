import { Component } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { AgendaPublicResponseModel } from 'src/app/_models/agenda-public.response.model';
import { AgendaService } from 'src/app/_services/agenda.service';
import { CatalogsService } from 'src/app/_services/catalogs.service';
import { PublicParticipationComponent } from '../public-participation/public-participation.component';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.scss']
})
export class IndexComponent {

  public TEXTS: any;
  public requests: AgendaPublicResponseModel[] | undefined;

  constructor(
    private _catalogsService: CatalogsService,
    private _agendaService: AgendaService,
    private _dialog: MatDialog
    ) {
    this.TEXTS = TextConstants;
    this.getRequests();
  }

  getRequests() {
    this._agendaService.getPublic().then(res => {
      this.requests = res?.data;
    });
  }

  save(data: AgendaPublicResponseModel) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '600px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      data: data,
      title: TextConstants.PUBLIC_OPINION,
      cancel: TextConstants.MESSAGE_CANCEL,
      accept: TextConstants.SAVE,
    }
    const dialogRef = this._dialog.open(PublicParticipationComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        // this.getUsers();
      }
    });
  }

}
