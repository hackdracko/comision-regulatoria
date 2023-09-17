import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { EMPTY_STRING, INTERNAL_PATHS } from '@data/constants/routes';
import { SkeletonComponent } from '@layout/skeleton/skeleton.component';
import { LoginModule } from '@modules/login/login.module';

const routes: Routes = [
 {
  path: EMPTY_STRING,
  component: SkeletonComponent,
  children: [
   {
    path: INTERNAL_PATHS.AUTH_LOGIN,
    loadChildren: () => import('@modules/login/login.module').then((m): typeof LoginModule => m.LoginModule),
   },
   { path: '**', redirectTo: EMPTY_STRING, pathMatch: 'full' },
  ],
 },
 { path: '**', redirectTo: EMPTY_STRING, pathMatch: 'full' },
];

@NgModule({
 imports: [RouterModule.forRoot(routes)],
 exports: [RouterModule],
})
export class AppRoutingModule {}