import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IndexComponent } from './index/index.component';
import { RegulatoryAgendaComponent } from './regulatory-agenda/regulatory-agenda.component';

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
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MainRoutingModule { }
