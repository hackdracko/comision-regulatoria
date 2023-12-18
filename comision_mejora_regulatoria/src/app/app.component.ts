import { Component, HostListener, OnDestroy } from '@angular/core';
import { AuthService } from './_services/auth.service';
import { LoaderService } from './_services/loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnDestroy {
  title = 'comision_mejora_regulatoria';
  public showLoader: boolean = false;

  constructor(
    private _authService: AuthService,
    private _loader: LoaderService
  ) {
    this._loader.$loaderObservable.subscribe(res => {
      this.showLoader = res;
    });
  }

  @HostListener('window:beforeunload')
  async ngOnDestroy()
  {
    await this._authService.logout();
  }
}
