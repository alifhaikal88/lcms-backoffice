import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {DashboardViewPage} from "@app/dashboard/pages/dashboard-view.page";
import {MsdDashboardDefaultPage} from "@app/dashboard/pages/msd-dashboard-default.page";
import {MsdDashboardUnit1Page} from "@app/dashboard/pages/msd-dashboard-unit1.page";
import {MsdDashboardUnit2Page} from "@app/dashboard/pages/msd-dashboard-unit2.page";
import {MsdDashboardUnit3Page} from "@app/dashboard/pages/msd-dashboard-unit3.page";
import {FdDashboardDefaultPage} from "@app/dashboard/pages/fd-dashboard-default.page";
import {ItmdDashboardDefaultPage} from "@app/dashboard/pages/itmd-dashboard-default.page";
import {FrontdeskDashboardPage} from "@app/dashboard/pages/frontdesk-dashboard.page";
import {
    ApplicationNotificationListPage
} from "@app/dashboard/application-notifications/pages/application-notification-list.page";
import {MyUserProfilePage} from "@app/dashboard/users/pages/my-user-profile.page.";
import {SupersetMsdDashboardPage} from "@app/dashboard/pages/superset-msd-dashboard.page";
import {MsdDashboardAlt1Page} from "@app/dashboard/pages/msd-dashboard-alt1.page";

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
                    path: 'msd-default',
                    data: {breadcrumb: 'MSD'},
                    component: MsdDashboardDefaultPage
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
                    path: 'msd-alt1',
                    data: {breadcrumb: 'MSD Alt1'},
                    component: MsdDashboardAlt1Page
                },
                {
                    path: 'fd-default',
                    data: {breadcrumb: 'FD'},
                    component: FdDashboardDefaultPage
                },
                {
                    path: 'itmd-default',
                    data: {breadcrumb: 'ITMD'},
                    component: ItmdDashboardDefaultPage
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
