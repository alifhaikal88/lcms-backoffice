import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {StaffDetailPage} from "@app/identity/staffs/pages/staff-detail.page";
import {StaffListPage} from "@app/identity/staffs/pages/staff-list.page";
import {UserDetailPage} from "@app/identity/users/pages/user-detail.page";
import {UserListPage} from "@app/identity/users/pages/user-list.page";
import {GroupListPage} from "@app/identity/groups/pages/group-list.page";
import {GroupDetailPage} from "@app/identity/groups/pages/group-detail.page";
import {
    UserOnboardingApplicationInboxPage
} from "@app/identity/user-onboarding-applications/pages/inbox/user-onboarding-application-inbox.page";
import {
    UserOnboardingApplicationAssignedTaskPage
} from "@app/identity/user-onboarding-applications/pages/inbox/user-onboarding-application-assigned-task.page";
import {
    UserOnboardingApplicationPooledTaskPage
} from "@app/identity/user-onboarding-applications/pages/inbox/user-onboarding-application-pooled-task.page";
import {
    UserOnboardingApplicationArchivedRecordPage
} from "@app/identity/user-onboarding-applications/pages/inbox/user-onboarding-application-archived-record.page";
import {
    UserTransferApplicationInboxPage
} from "@app/identity/user-transfer-applications/pages/inbox/user-transfer-application-inbox.page";
import {
    UserTransferApplicationAssignedTaskPage
} from "@app/identity/user-transfer-applications/pages/inbox/user-transfer-application-assigned-task.page";
import {
    UserTransferApplicationPooledTaskPage
} from "@app/identity/user-transfer-applications/pages/inbox/user-transfer-application-pooled-task.page";
import {
    UserTransferApplicationArchivedRecordPage
} from "@app/identity/user-transfer-applications/pages/inbox/user-transfer-application-archived-record.page";
import {
    DividendCalculationWorkflowPage
} from "@app/dividend/dividend-calculations/pages/workflow/dividend-calculation-workflow.page";
import {
    DividendCalculationTaskStarterPage
} from "@app/dividend/dividend-calculations/pages/workflow/dividend-calculation-task-starter.page";
import {
    DividendCalculationTaskDetailPage
} from "@app/dividend/dividend-calculations/pages/workflow/dividend-calculation-task-detail.page";
import {
    UserOnboardingApplicationWorkflowPage
} from "@app/identity/user-onboarding-applications/pages/workflow/user-onboarding-application-workflow.page";
import {
    UserOnboardingApplicationTaskStarterPage
} from "@app/identity/user-onboarding-applications/pages/workflow/user-onboarding-application-task-starter.page";
import {
    UserOnboardingApplicationTaskDetailPage
} from "@app/identity/user-onboarding-applications/pages/workflow/user-onboarding-application-task-detail.page";
import {
    UserTransferApplicationWorkflowPage
} from "@app/identity/user-transfer-applications/pages/workflow/user-transfer-application-workflow.page";
import {
    UserTransferApplicationTaskStarterPage
} from "@app/identity/user-transfer-applications/pages/workflow/user-transfer-application-task-starter.page";
import {
    UserTransferApplicationTaskDetailPage
} from "@app/identity/user-transfer-applications/pages/workflow/user-transfer-application-task-detail.page";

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
            path: 'user-onboarding-applications/inbox',
            data: {breadcrumb: 'User Onboarding'},
            component: UserOnboardingApplicationInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: UserOnboardingApplicationAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: UserOnboardingApplicationPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: UserOnboardingApplicationArchivedRecordPage,
                },
            ]
        },
        {
            path: 'user-onboarding-applications/workflow',
            data: {breadcrumb: 'User Onboarding'},
            component: UserOnboardingApplicationWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: UserOnboardingApplicationTaskStarterPage,
                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: UserOnboardingApplicationTaskDetailPage,
                },
            ]
        },
        {
            path: 'user-transfer-applications/inbox',
            data: {breadcrumb: 'User Transfer'},
            component: UserTransferApplicationInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: UserTransferApplicationAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: UserTransferApplicationPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: UserTransferApplicationArchivedRecordPage,
                },
            ]
        },
        {
            path: 'user-transfer-applications/workflow',
            data: {breadcrumb: 'User Transfer'},
            component: UserTransferApplicationWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: UserTransferApplicationTaskStarterPage,
                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: UserTransferApplicationTaskDetailPage,
                },
            ]
        },

    ])],
    exports: [RouterModule]
})
export class IdentityRoutingModule {
}
