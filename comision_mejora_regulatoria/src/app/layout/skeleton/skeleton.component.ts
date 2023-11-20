import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/_services/auth.service';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-skeleton',
  templateUrl: './skeleton.component.html',
  styleUrls: ['./skeleton.component.scss']
})
export class SkeletonComponent implements OnInit {
  isLogged: boolean;
  menu = [{'id': 1, 'menu': 'Control Usuarios', 'route': 'users'}, {'id': 2, 'menu': 'Bandeja de solicitudes', 'route': 'index'} , {'id': 3, 'menu': 'Agenda regulatoria', 'route': 'regulatory-agenda'}]
  
  //'Control Usuarios', 'Bandeja de solicitudes', 'Agenda regulatoria'}];
  private authSubscription: Subscription | undefined;

  constructor(
    private _authService: AuthService,
    private _router: Router
  ) {
    this.isLogged = false;
  }

  ngOnInit(): void {
    this.authSubscription = this._authService.test.subscribe(
      res => {
        debugger;
      }
    );
    //  this._authService.isLoggedIn.subscribe(res=> {
    //   debugger;
    // });
    // this._authService.isAuthenticated();
  }

  changeMenu(router: string) {
    this._router.navigateByUrl('/main/' + router);
  }

}
