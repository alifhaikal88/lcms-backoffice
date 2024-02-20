import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {HajjWithdrawalTaskDetailPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-task-detail.page";
import {HajjWithdrawalTaskNewPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-task-new.page";
import {HajjWithdrawalPooledTaskPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-pooled-task.page";
import {HajjWithdrawalAssignedTaskPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-assigned-task.page";
import {ProgramListPage} from "@app/withdrawal/programs/pages/program-list.page";
import {
    ContributionVerificationInboxPage
} from "@app/deposit/contribution-verifications/pages/inbox/contribution-verification-inbox.page";
import {
    ContributionVerificationAssignedTaskPage
} from "@app/deposit/contribution-verifications/pages/inbox/contribution-verification-assigned-task.page";
import {
    ContributionVerificationPooledTaskPage
} from "@app/deposit/contribution-verifications/pages/inbox/contribution-verification-pooled-task.page";
import {
    ContributionVerificationArchivedRecordPage
} from "@app/deposit/contribution-verifications/pages/inbox/contribution-verification-archived-record.page";
import {
    ContributionVerificationWorkflowPage
} from "@app/deposit/contribution-verifications/pages/workflow/contribution-verification-workflow.page";
import {
    ContributionVerificationTaskStarterPage
} from "@app/deposit/contribution-verifications/pages/workflow/contribution-verification-task-starter.page";
import {
    ContributionVerificationTaskDetailPage
} from "@app/deposit/contribution-verifications/pages/workflow/contribution-verification-task-detail.page";
import {
    ProgramWithdrawalInboxPage
} from "@app/withdrawal/program-withdrawals/pages/inbox/program-withdrawal-inbox.page";
import {
    ProgramWithdrawalAssignedTaskPage
} from "@app/withdrawal/program-withdrawals/pages/inbox/program-withdrawal-assigned-task.page";
import {
    ProgramWithdrawalTaskStarterPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-task-starter.page";
import {
    ProgramWithdrawalPooledTaskPage
} from "@app/withdrawal/program-withdrawals/pages/inbox/program-withdrawal-pooled-task.page";
import {
    ProgramWithdrawalArchivedRecordPage
} from "@app/withdrawal/program-withdrawals/pages/inbox/program-withdrawal-archived-record.page";
import {
    ProgramWithdrawalWorkflowPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-workflow.page";
import {
    ProgramWithdrawalTaskDetailPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-task-detail.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'programs',
            component: ProgramListPage,
        },
        {
            path: 'program-withdrawals/inbox',
            data: {breadcrumb: 'Contribution Verifications'},
            component: ProgramWithdrawalInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'Assigned Tasks'},
                    component: ProgramWithdrawalAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Pooled Tasks'},
                    component: ProgramWithdrawalPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: ProgramWithdrawalArchivedRecordPage,
                },
            ]
        },
        {
            path: 'program-withdrawals/workflow',
            data: {breadcrumb: 'Contribution Verifications'},
            component: ProgramWithdrawalWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: ProgramWithdrawalTaskStarterPage,

                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: ProgramWithdrawalTaskDetailPage,
                },
            ]
        },
        {
            path: 'hajj-withdrawals',
            component: HajjWithdrawalAssignedTaskPage,
        },
        {
            path: 'hajj-withdrawals/assigned',
            component: HajjWithdrawalAssignedTaskPage,
        },
        {
            path: 'hajj-withdrawals/pooled',
            component: HajjWithdrawalPooledTaskPage,
        },
        {
            path: 'hajj-withdrawals/task/new',
            component: HajjWithdrawalTaskNewPage,
        },
        {
            path: 'hajj-withdrawals/task/:taskId',
            component: HajjWithdrawalTaskDetailPage,
        },

    ])],
    exports: [RouterModule]
})
export class WithdrawalRoutingModule {
}
