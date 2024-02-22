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
            {
                path: 'dashboard',
                data: {breadcrumb: 'Home'},
                loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule)
            },
            {
                path: 'common',
                data: {breadcrumb: 'Common'},
                loadChildren: () => import('./common/common.module').then(m => m.CommonModule)
            },
            {
                path: 'system',
                data: {breadcrumb: 'Maintenance'},
                loadChildren: () => import('./system/system.module').then(m => m.SystemModule)
            },
            {
                path: 'identity',
                data: {breadcrumb: 'Identity'},
                loadChildren: () => import('./identity/identity.module').then(m => m.IdentityModule)
            },
            {
                path: 'registry',
                data: {breadcrumb: 'Registry'},
                loadChildren: () => import('./registry/registry.module').then(m => m.RegistryModule)
            },
            {
                path: 'accounting',
                data: {breadcrumb: 'Accounting'},
                loadChildren: () => import('./accounting/accounting.module').then(m => m.AccountingModule)
            },
            {
                path: 'deposit',
                data: {breadcrumb: 'Deposit'},
                loadChildren: () => import('./deposit/deposit.module').then(m => m.DepositModule)
            },
            {
                path: 'withdrawal',
                data: {breadcrumb: 'Withdrawal'},
                loadChildren: () => import('./withdrawal/withdrawal.module').then(m => m.WithdrawalModule)
            },
            {
                path: 'maintenance',
                data: {breadcrumb: 'Maintenance'},
                loadChildren: () => import('./maintenance/maintenance.module').then(m => m.MaintenanceModule)
            },
            {
                path: 'profile',
                data: {breadcrumb: 'User Management'},
                loadChildren: () => import('./demo/components/profile/profile.module').then(m => m.ProfileModule)
            },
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
