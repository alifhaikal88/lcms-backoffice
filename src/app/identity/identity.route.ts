import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {StaffDetailPage} from "@app/identity/staffs/pages/staff-detail.page";
import {StaffListPage} from "@app/identity/staffs/pages/staff-list.page";
import {UserDetailPage} from "@app/identity/users/pages/user-detail.page";
import {UserListPage} from "@app/identity/users/pages/user-list.page";
import {UserApplicationAssignedTaskPage} from "@app/identity/user-applications/pages/workflow/user-application-assigned-task.page";
import {UserApplicationTaskDetailPage} from "@app/identity/user-applications/pages/workflow/user-application-task-detail.page";
import {UserApplicationTaskNewPage} from "@app/identity/user-applications/pages/workflow/user-application-task-new.page";
import {UserApplicationPooledTaskPage} from "@app/identity/user-applications/pages/workflow/user-application-pooled-task.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'administration/users',
            data: {breadcrumb: 'User List'},
            component: UserListPage
        },
        {
            path: 'administration/user/:username',
            data: {breadcrumb: 'User Detail'},
            component: UserDetailPage
        },
        {
            path: 'administration/staffs',
            data: {breadcrumb: 'Staff List'},
            component: StaffListPage
        },
        {
            path: 'administration/staffs/:username',
            data: {breadcrumb: 'Staff Detail'},
            component: StaffDetailPage
        },
        {
            path: 'user-applications',
            data: {breadcrumb: 'User Application Assigned List'},
            component: UserApplicationAssignedTaskPage,
        },
        {
            path: 'user-applications/assigned',
            data: {breadcrumb: 'User Application Assigned List'},
            component: UserApplicationAssignedTaskPage,
        },
        {
            path: 'user-applications/pooled',
            data: {breadcrumb: 'User Application Pooled List'},
            component: UserApplicationPooledTaskPage,
        },
        {
            path: 'user-applications/task/new',
            data: {breadcrumb: 'User Application  New Task'},
            component: UserApplicationTaskNewPage,
        },
        {
            path: 'user-applications/task/:taskId',
            data: {breadcrumb: 'User Application Task Detail'},
            component: UserApplicationTaskDetailPage,
        },

    ])],
    exports: [RouterModule]
})
export class IdentityRoutingModule {
}
