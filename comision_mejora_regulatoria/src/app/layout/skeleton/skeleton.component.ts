import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/_services/auth.service';
import { Subscription } from 'rxjs';
import { MenuService } from 'src/app/_services/menu.service';
import { SessionService } from 'src/app/_services/session.service';

@Component({
  selector: 'app-skeleton',
  templateUrl: './skeleton.component.html',
  styleUrls: ['./skeleton.component.scss']
})
export class SkeletonComponent {
  isAuth: boolean;
  public version: string;
  public role: any;
  public dataUser: any;
  public menu: any[] = [];
  
  constructor(
    private _authService: AuthService,
    private _sessionService: SessionService,
    public _menuService: MenuService,
    private _router: Router
  ) {
    this.isAuth = false;
    this.version = this._sessionService.version();
    console.log('Version: ' + this.version);
    this.authorization();
    this.initMenuActive();
  }

  ngOnInit(): void {
  }

  authorization() {
    this._authService.data$.subscribe(res => {
      this.isAuth = res;
      if(res) this.getMenu(); console.log('Building menu'); this.role = this._sessionService.getUser().role; this.dataUser = this._sessionService.getUser();
    });
  }

  changeMenu(data: any) {
    console.log(data.route);
    this.checkMenuActive(data.id);
    this._router.navigateByUrl(data.route);
  }

  initMenuActive() {
    let menuActive = this._sessionService.getSession('menuActive');
    this.checkMenuActive(menuActive ? +menuActive : 2);
  }

  checkMenuActive(id: number) {
    this._sessionService.setSession('menuActive', id.toString())
    this.menu.forEach(v => { v.id === id ? v.isActive = true : v.isActive = false; });
  }

  getMenu() {
    this.menu = [
      {"id": 1, "menu": "Control usuarios", "route": "/user/index", "isActive": false, "role": ["ADMIN"]},
      {"id": 2, "menu": "Bandeja de solicitudes", "route": "/regulatory/index", "isActive": false, "role": ["REGULATORY_AGENDA"]},
      {"id": 3, "menu": "Crear Agenda regulatoria", "route": "/regulatory/create", "isActive": false, "role": ["REGULATORY_AGENDA"]},
      {"id": 4, "menu": "Bandeja de solicitudes", "route": "/supervisor/index", "isActive": false, "role": ["SUPERVISOR"]},
      {"id": 5, "menu": "Bandeja de solicitudes", "route": "/analyst/index", "isActive": false, "role": ["ANALYST"]},
      {"id": 6, "menu": "Bandeja de solicitudes", "route": "/commissioner/index", "isActive": false, "role": ["COMMISIONER"]},
      {"id": 7, "menu": "Indicadores", "route": "/supervisor/indicators", "isActive": false, "role": ["SUPERVISOR"]},
      {"id": 8, "menu": "Sesiones", "route": "/user/sessions", "isActive": false, "role": ["ADMIN"]},
    ]
  }

}
