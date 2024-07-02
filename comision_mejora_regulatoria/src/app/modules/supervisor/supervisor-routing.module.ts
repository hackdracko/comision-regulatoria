import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IndexComponent } from './index/index.component';
import { ViewComponent } from './view/view.component';
import { IndicatorsComponent } from 'src/app/common/indicators/indicators.component';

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
    path: 'view/:id', component: ViewComponent
  },
  {
    path: 'indicators', component: IndicatorsComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SupervisorRoutingModule { }
