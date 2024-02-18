import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {StaffDetailPage} from "@app/identity/staffs/pages/staff-detail.page";
import {StaffListPage} from "@app/identity/staffs/pages/staff-list.page";
import {UserDetailPage} from "@app/identity/users/pages/user-detail.page";
import {UserListPage} from "@app/identity/users/pages/user-list.page";
import {GroupListPage} from "@app/identity/groups/pages/group-list.page";
import {GroupDetailPage} from "@app/identity/groups/pages/group-detail.page";
import {UserApplicationInboxPage} from "@app/identity/user-applications/pages/inbox/user-application-inbox.page";
import {
    UserApplicationAssignedTaskPage
} from "@app/identity/user-applications/pages/inbox/user-application-assigned-task.page";
import {
    UserApplicationPooledTaskPage
} from "@app/identity/user-applications/pages/inbox/user-application-pooled-task.page";
import {
    UserApplicationArchivedRecordPage
} from "@app/identity/user-applications/pages/inbox/user-application-archived-record.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'users',
            data: {breadcrumb: 'User List'},
            component: UserListPage
        },
        {
            path: 'users/:username',
            data: {breadcrumb: 'User Detail'},
            component: UserDetailPage
        },
        {
            path: 'groups',
            data: {breadcrumb: 'Group List'},
            component: GroupListPage
        },
        {
            path: 'groups/:name',
            data: {breadcrumb: 'Group Detail'},
            component: GroupDetailPage
        },
        {
            path: 'staffs',
            data: {breadcrumb: 'Staff List'},
            component: StaffListPage
        },
        {
            path: 'staffs/:username',
            data: {breadcrumb: 'Staff Detail'},
            component: StaffDetailPage
        },
        {
            path: 'user-applications/inbox',
            data: {breadcrumb: 'User Applications'},
            component: UserApplicationInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'Assigned Tasks'},
                    component: UserApplicationAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Pooled Tasks'},
                    component: UserApplicationPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: UserApplicationArchivedRecordPage,
                },
            ]

        }
    ])],
    exports: [RouterModule]
})
export class IdentityRoutingModule {
}
