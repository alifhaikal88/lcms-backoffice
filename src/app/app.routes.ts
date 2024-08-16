import {NgModule} from '@angular/core';
import {ExtraOptions, RouterModule, Routes} from '@angular/router';
import {AppLayoutComponent} from './layout/app.layout.component';
import {LoginPage} from "@app/auth/login.page";
import {AuthGuard} from "@app/shared/guards/auth.guard";

const routerOptions: ExtraOptions = {
    anchorScrolling: 'enabled',
    // enableTracing: true,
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
                path: 'dividend',
                data: {breadcrumb: 'Dividend'},
                loadChildren: () => import('./dividend/dividend.module').then(m => m.DividendModule)
            },
            {
                path: 'payment',
                data: {breadcrumb: 'Payment'},
                loadChildren: () => import('./payment/payment.module').then(m => m.PaymentModule)
            },
            {
                path: 'maintenance',
                data: {breadcrumb: 'Maintenance'},
                loadChildren: () => import('./maintenance/maintenance.module').then(m => m.MaintenanceModule)
            },
            {
                path: 'integration',
                data: {breadcrumb: 'Integration'},
                loadChildren: () => import('./integration/integration.module').then(m => m.IntegrationModule)
            },
            {
                path: 'storage',
                data: {breadcrumb: 'Storage'},
                loadChildren: () => import('./storage/storage.module').then(m => m.StorageModule)
            },
            {
                path: 'frontdesk',
                data: {breadcrumb: 'Frontdesk'},
                loadChildren: () => import('@app/frontdesk/frontdesk.module').then(m => m.FrontdeskModule)
            },
        ]
    },
    {
        path: 'auth',
        data: {breadcrumb: 'Auth'},
        loadChildren: () => import('./demo/components/auth/auth.module').then(m => m.AuthModule)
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
