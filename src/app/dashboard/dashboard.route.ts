import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {DashboardViewPage} from "@app/dashboard/pages/dashboard-view.page";
import {MsdDashboardPage} from "@app/dashboard/pages/msd-dashboard.page";
import {MsdDashboardUnit1Page} from "@app/dashboard/pages/msd-dashboard-unit1.page";
import {MsdDashboardUnit2Page} from "@app/dashboard/pages/msd-dashboard-unit2.page";
import {MsdDashboardUnit3Page} from "@app/dashboard/pages/msd-dashboard-unit3.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'view',
            data: {breadcrumb: 'Dashboard'},
            component: DashboardViewPage,
            children: [
                {
                    path: 'msd',
                    data: {breadcrumb: 'MSD'},
                    component: MsdDashboardPage
                },
                {
                    path: 'msd-unit1',
                    data: {breadcrumb: 'MSD Unit1'},
                    component: MsdDashboardUnit1Page
                },
                {
                    path: 'msd-unit2',
                    data: {breadcrumb: 'MSD Unit2'},
                    component: MsdDashboardUnit2Page
                },
                {
                    path: 'msd-dashboard-unit3',
                    data: {breadcrumb: 'MSD Unit3'},
                    component: MsdDashboardUnit3Page
                },
            ]
        },
    ])],
    exports: [RouterModule]
})
export class DashboardRoutingModule {
    constructor() {
    }
}
