import { Component, HostListener, OnDestroy } from '@angular/core';
import { AuthService } from './_services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnDestroy {
  title = 'comision_mejora_regulatoria';

  constructor(private _authService: AuthService) { }

  @HostListener('window:beforeunload')
  async ngOnDestroy()
  {
    await this._authService.logout();
  }
}
