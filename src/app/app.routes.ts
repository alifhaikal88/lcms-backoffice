import {NgModule} from '@angular/core';
import {ExtraOptions, RouterModule, Routes} from '@angular/router';
import {AppLayoutComponent} from './layout/app.layout.component';
import {LoginPage} from "@app/auth/login.page";
import {AuthGuard} from "@app/shared/guards/auth.guard";

const routerOptions: ExtraOptions = {
    anchorScrolling: 'enabled'
};

const routes: Routes = [
    {
        path: 'login', component: LoginPage
    },
    {
        path: '', component: AppLayoutComponent,
        canActivate: [AuthGuard],
        children: [
            {path: 'common', loadChildren: () => import('./common/common.module').then(m => m.CommonModule)},
            {path: 'identity', loadChildren: () => import('./identity/identity.module').then(m => m.IdentityModule)},
            {path: 'registry', loadChildren: () => import('./registry/registry.module').then(m => m.RegistryModule)},
            // {path: 'receivable', loadChildren: () => import('./receivable/receivable.module').then(m => m.WithdrawalModule)},
            {path: 'withdrawal', loadChildren: () => import('./withdrawal/withdrawal.module').then(m => m.WithdrawalModule)},
            {
                path: 'profile',
                data: {breadcrumb: 'User Management'},
                loadChildren: () => import('./demo/components/profile/profile.module').then(m => m.ProfileModule)
            },
            {
                path: 'apps',
                data: {breadcrumb: 'Apps'},
                loadChildren: () => import('./demo/components/apps/apps.module').then(m => m.AppsModule)
            }
        ]
    },
    {
        path: 'auth',
        data: {breadcrumb: 'Auth'},
        loadChildren: () => import('./demo/components/auth/auth.module').then(m => m.AuthModule)
    },
    {
        path: 'landing',
        loadChildren: () => import('./demo/components/landing/landing.module').then(m => m.LandingModule)
    },
    {
        path: 'notfound',
        loadChildren: () => import('./demo/components/notfound/notfound.module').then(m => m.NotfoundModule)
    },
    {path: '**', redirectTo: '/notfound'}
];

@NgModule({
    imports: [RouterModule.forRoot(routes, routerOptions)],
    exports: [RouterModule]
})
export class AppRoutes {
}
