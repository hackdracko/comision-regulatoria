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


  constructor(private _authService: AuthService) {

  }

  logout() {
    this._authService.logout();
  }
}
