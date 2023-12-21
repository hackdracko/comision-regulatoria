import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AuthService } from 'src/app/_services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @Input() isAuth!: boolean;
  @Output() isAuthChange = new EventEmitter<boolean>();
  @Input() dataUser: any;
  @Output() dataUserChange = new EventEmitter<any>();


  constructor(
    private _authService: AuthService
  ) {
  }

  logout() {
    this._authService.logout();
  }

  getDate(date: string) : string {
    console.log(date);
    const dateSplit = date.split("-");
    return `${dateSplit[2]} de ${this.getMonths(dateSplit[1])} ${dateSplit[0]}`;
  }

  getMonths(month: string) : string {
    let descMonth = '';
    switch (month) {
      case "01":
        descMonth = "Enero";
        break;
      case "02":
        descMonth = "Febrero";
        break;
      case "03":
        descMonth = "Marzo";
        break;
      case "04":
        descMonth = "Abril";
        break;
      case "05":
        descMonth = "Mayo";
        break;
      case "06":
        descMonth = "Junio";
        break;
      case "07":
        descMonth = "Julio";
        break;
      case "08":
        descMonth = "Agosto";
        break;
      case "09":
        descMonth = "Septiembre";
        break;
      case "10":
        descMonth = "Octubre";
        break;
      case "11":
        descMonth = "Noviembre";
        break;
      case "12":
        descMonth = "Diciembre";
        break;
    
      default:
        descMonth = "NA";
        break;
    }
    return descMonth;
  }
}
