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
        {path: 'administration/users', component: UserListPage},
        {path: 'administration/user/:username', component: UserDetailPage},
        {path: 'administration/staffs', component: StaffListPage},
        {path: 'administration/staffs/:username', component: StaffDetailPage},
        {
            path: 'user-applications',
            component: UserApplicationAssignedTaskPage,
        },
        {
            path: 'user-applications/assigned',
            component: UserApplicationAssignedTaskPage,
        },
        {
            path: 'user-applications/pooled',
            component: UserApplicationPooledTaskPage,
        },
        {
            path: 'user-applications/task/new',
            component: UserApplicationTaskNewPage,
        },
        {
            path: 'user-applications/task/:taskId',
            component: UserApplicationTaskDetailPage,
        },

    ])],
    exports: [RouterModule]
})
export class IdentityRoutingModule {
}
