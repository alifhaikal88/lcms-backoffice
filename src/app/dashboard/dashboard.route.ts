import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {DashboardPage} from "@app/dashboard/pages/dashboard.page";

@NgModule({
    imports: [RouterModule.forChild([
        {path: '', data: { breadcrumb: 'Dashboard' }, component: DashboardPage},
        {path: 'dashboard', data: { breadcrumb: 'Dashboard' }, component: DashboardPage},
    ])],
    exports: [RouterModule]
})
export class DashboardRoutingModule {
}
