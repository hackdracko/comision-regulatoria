import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { EMPTY_STRING, INTERNAL_PATHS } from '@data/constants/routes';
import { SkeletonComponent } from '@layout/skeleton/skeleton.component';
import { LoginModule } from '@modules/login/login.module';
import { MainModule } from '@modules/main/main.module';
import { UserModule } from '@modules/user/user.module';
import { AuthGuard } from './_guard/auth.guard';

const routes: Routes = [
 {
  path: EMPTY_STRING,
  component: SkeletonComponent,
  children: [
    {
        path: INTERNAL_PATHS.MAIN_INDEX,
        loadChildren: () => import('@modules/main/main.module').then(m => m.MainModule),
        canActivate: [AuthGuard]
    },
    {
        path: INTERNAL_PATHS.AUTH_LOGIN,
        loadChildren: () => import('@modules/login/login.module').then(m => m.LoginModule),
    },
    {
        path: INTERNAL_PATHS.USER_INDEX,
        loadChildren: () => import('@modules/user/user.module').then(m => m.UserModule),
        canActivate: [AuthGuard]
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