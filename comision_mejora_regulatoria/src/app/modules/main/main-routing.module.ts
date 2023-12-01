import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IndexComponent } from './index/index.component';
import { RegulatoryAgendaComponent } from './regulatory-agenda/regulatory-agenda.component';
import { SupervisorComponent } from './supervisor/supervisor.component';

const routes: Routes = [
  {
    path : '',
    redirectTo: 'index',
    pathMatch: 'full',
  },
  {
    path: 'index', component: IndexComponent
  },
  {
    path: 'regulatory-agenda', component: RegulatoryAgendaComponent
  },
  {
    path: 'supervisor', component: SupervisorComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MainRoutingModule { }
