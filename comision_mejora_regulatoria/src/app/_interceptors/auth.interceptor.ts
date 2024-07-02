import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHandler, HttpHeaders, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
// import { environment } from './../../environments/environment';
import { Router } from '@angular/router';
import { BehaviorSubject, finalize, tap, timeout } from 'rxjs';
import { SessionService } from '../_services/session.service';
import { AuthService } from '../_services/auth.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { TextConstants } from '../_constants/texts.contants';
import { MessageComponent } from '../common/message/message.component';
import { LoaderService } from '../_services/loader.service';

@Injectable({
  providedIn: 'root'
})
export class AuthInterceptor implements HttpInterceptor {

  private _token: string | string[];

  constructor(
    private _session: SessionService,
    private _auth: AuthService,
    private _loader: LoaderService,
    private _dialog: MatDialog,
    private _router: Router
  ) {
    this._token = '';
  }

  intercept(req: HttpRequest<any>, next: HttpHandler) {
    this._loader.setLoader(true);
    const started = Date.now();
    let ok: string;
    this._token = this._session.getToken() || [];
    let headers: HttpHeaders = req.headers;
    if (!req.url.includes("obtenerToken")) {
      try {

        headers = headers.append('X-Auth-Token', this._token)
      } catch (error) {
        headers = headers.append('X-Auth-Token', '');
      }
    }

    let authReq = req.clone({ headers });

    return next.handle(authReq)
    .pipe(
      tap({
        // Succeeds when there is a response; ignore other events
        next: (event) => (ok = event instanceof HttpResponse ? 'succeeded' : ''),
        // Operation failed; error is an HttpErrorResponse
        error: _error => {
          switch (_error.status) {
            case 401:
                if(_error.url.includes('public')) {
                  this.errorMessage(_error);
                } else {
                  this._auth.logout();
                }
              break;
            case 500:
              this.sessionExpired();
              break;
            default:
              this.errorMessage(_error);
              break;
          }
        }
      }),
      // Log when response observable either completes or errors
      finalize(() => {
        const elapsed = Date.now() - started;
        const msg = `${req.method} "${req.urlWithParams}"
           ${ok} in ${elapsed} ms.`;
        console.log(msg);
        this._loader.setLoader(false);
      })
    );
  }

  errorMessage(error: any) {
    const errorFromService = error?.error?.message;
    const contentMessage = errorFromService ? `${errorFromService}` : `${TextConstants.ERROR_MESSAGE} ${error.url}`;
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: `${TextConstants.ERROR} ${error.status}`,
      content: contentMessage,
      cancel: '',
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {

    });
  }

  sessionExpired() {
    const contentMessage = 'La sesión expiro';
    const dialogConfig = new MatDialogConfig();
    dialogConfig.width = '400px';
    dialogConfig.disableClose = true;
    dialogConfig.data = {
      type: 'message',
      title: 'Mensaje de sesión',
      content: contentMessage,
      cancel: '',
      accept: TextConstants.MESSAGE_ACCEPT
    }
    const dialogRef = this._dialog.open(MessageComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      this._session.clearSession();
      this._router.navigateByUrl('login');
    });
  }
}
