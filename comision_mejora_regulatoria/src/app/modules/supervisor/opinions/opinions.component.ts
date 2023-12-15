import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SharedModule } from '@shared/shared.module';
import { TextConstants } from 'src/app/_constants/texts.contants';
import { OpinionsByRolResponseModel } from 'src/app/_models/opinions-by-rol.response.model';
import { AgendaService } from 'src/app/_services/agenda.service';
import { SessionService } from 'src/app/_services/session.service';

@Component({
  selector: 'app-opinions',
  templateUrl: './opinions.component.html',
  styleUrls: ['./opinions.component.scss'],
  standalone: true,
  imports: [
    SharedModule
  ]
})
export class OpinionsComponent {
  public TEXTS: any;
  public opinions: OpinionsByRolResponseModel[] | undefined;

  constructor(
    private _sessionService: SessionService,
    private _agendaService: AgendaService,
    public dialogRef: MatDialogRef<OpinionsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    //this.dataUser = data.data;
    //console.log(data);
    this.TEXTS = TextConstants;
    this.getOpinions();
  }

  getOpinions() {
    this._agendaService.getOpinionsByRequests(this.data.data, this._sessionService.getUser().idUser).then(res => {
      if(res?.success) {
        this.opinions = res.data;
      }
    });
  }

  close(): void {
    this.dialogRef.close();
  }


}
