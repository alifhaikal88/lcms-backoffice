import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {DashboardPage} from "@app/dashboard/pages/dashboard.page";

@NgModule({
    imports: [RouterModule.forChild([
        {path: '', data: { breadcrumb: 'LCMS Dashboard' }, component: DashboardPage},
        {path: 'dashboard', data: { breadcrumb: 'LCMS Dashboard' }, component: DashboardPage},
    ])],
    exports: [RouterModule]
})
export class DashboardRoutingModule {
}
