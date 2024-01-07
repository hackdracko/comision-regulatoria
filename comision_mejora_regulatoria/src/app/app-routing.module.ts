import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { EMPTY_STRING, INTERNAL_PATHS } from '@data/constants/routes';
import { SkeletonComponent } from '@layout/skeleton/skeleton.component';
import { LoginModule } from '@modules/login/login.module';
import { UserModule } from '@modules/user/user.module';
import { AuthGuard } from './_guard/auth.guard';

const routes: Routes = [
 {
  path: EMPTY_STRING,
  component: SkeletonComponent,
  children: [
    {
        path: INTERNAL_PATHS.AUTH_LOGIN,
        loadChildren: () => import('@modules/login/login.module').then(m => m.LoginModule),
    },
    {
        path: INTERNAL_PATHS.USER_INDEX,
        loadChildren: () => import('@modules/user/user.module').then(m => m.UserModule),
        canActivate: [AuthGuard]
    },
    {
        path: INTERNAL_PATHS.REGULATORY_INDEX,
        loadChildren: () => import('@modules/regulatory/regulatory.module').then(m => m.RegulatoryModule),
        canActivate: [AuthGuard]
    },
    {
        path: INTERNAL_PATHS.SUPERVISOR_INDEX,
        loadChildren: () => import('@modules/supervisor/supervisor.module').then(m => m.SupervisorModule),
        canActivate: [AuthGuard]
    },
    {
        path: INTERNAL_PATHS.ANALYST_INDEX,
        loadChildren: () => import('@modules/analyst/analyst.module').then(m => m.AnalystModule),
        canActivate: [AuthGuard]
    },
    {
        path: INTERNAL_PATHS.COMMISSIONER_INDEX,
        loadChildren: () => import('@modules/commissioner/commissioner.module').then(m => m.CommissionerModule),
        canActivate: [AuthGuard]
    },
    {
        path: INTERNAL_PATHS.PUBLIC_INDEX,
        loadChildren: () => import('@modules/public/public.module').then(m => m.PublicModule)
    },
    { path: '**', redirectTo: INTERNAL_PATHS.PUBLIC_INDEX, pathMatch: 'full' },
  ],
 },
 { path: '**', redirectTo: INTERNAL_PATHS.PUBLIC_INDEX, pathMatch: 'full' },
];

@NgModule({
 imports: [RouterModule.forRoot(routes)],
 exports: [RouterModule],
})
export class AppRoutingModule {}