import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {DashboardViewPage} from "@app/dashboard/pages/dashboard-view.page";
import {MsdDashboardPage} from "@app/dashboard/pages/msd-dashboard.page";
import {MsdDashboardUnit1Page} from "@app/dashboard/pages/msd-dashboard-unit1.page";
import {MsdDashboardUnit2Page} from "@app/dashboard/pages/msd-dashboard-unit2.page";
import {MsdDashboardUnit3Page} from "@app/dashboard/pages/msd-dashboard-unit3.page";
import {FdDashboardPage} from "@app/dashboard/pages/fd-dashboard.page";
import {ItmdDashboardPage} from "@app/dashboard/pages/itmd-dashboard.page";
import {FrontdeskDashboardPage} from "@app/dashboard/pages/frontdesk-dashboard.page";
import {
    ApplicationNotificationListPage
} from "@app/dashboard/application-notifications/pages/application-notification-list.page";
import {MyUserProfilePage} from "@app/dashboard/users/pages/my-user-profile.page.";
import {SupersetMsdDashboardPage} from "@app/dashboard/pages/superset-msd-dashboard.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'my-user-profile',
            data: {breadcrumb: 'My Profile'},
            component: MyUserProfilePage,
        },
        {
            path: 'application-notifications',
            data: {breadcrumb: 'Application Notification'},
            component: ApplicationNotificationListPage,
        },
        {
            path: 'view',
            data: {breadcrumb: 'Dashboard'},
            component: DashboardViewPage,
            children: [
                {
                    path: 'superset-msd',
                    data: {breadcrumb: 'MSD'},
                    component: SupersetMsdDashboardPage
                },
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
                    path: 'msd-unit3',
                    data: {breadcrumb: 'MSD Unit3'},
                    component: MsdDashboardUnit3Page
                },
                {
                    path: 'fd',
                    data: {breadcrumb: 'FD'},
                    component: FdDashboardPage
                },
                {
                    path: 'itmd',
                    data: {breadcrumb: 'ITMD'},
                    component: ItmdDashboardPage
                },
                {
                    path: 'frontdesk',
                    data: {breadcrumb: 'Frontdesk'},
                    component: FrontdeskDashboardPage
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
