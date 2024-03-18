import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {
    EducationWithdrawalTaskDetailPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-task-detail.page";
import {ProgramListPage} from "@app/withdrawal/programs/pages/program-list.page";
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
import {WithdrawalBudgetListPage} from "@app/withdrawal/withdrawal-budgets/pages/withdrawal-budget-list.page";
import {WithdrawalBudgetDetailPage} from "@app/withdrawal/withdrawal-budgets/pages/withdrawal-budget-detail.page";
import {WithdrawalChecklistListPage} from "@app/withdrawal/withdrawal-checklists/pages/withdrawal-checklist-list.page";
import {
    EducationWithdrawalArchivedRecordPage
} from "@app/withdrawal/education-withdrawals/pages/inbox/education-withdrawal-archived-record.page";
import {
    EducationWithdrawalInboxPage
} from "@app/withdrawal/education-withdrawals/pages/inbox/education-withdrawal-inbox.page";
import {
    EducationWithdrawalWorkflowPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-workflow.page";
import {
    EducationWithdrawalTaskStarterPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-task-starter.page";
import {
    EducationWithdrawalAssignedTaskPage
} from "@app/withdrawal/education-withdrawals/pages/inbox/education-withdrawal-assigned-task.page";
import {
    EducationWithdrawalPooledTaskPage
} from "@app/withdrawal/education-withdrawals/pages/inbox/education-withdrawal-pooled-task.page";
import {
    HajjWithdrawalTaskDetailPage
} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-task-detail.page";
import {HajjWithdrawalInboxPage} from "@app/withdrawal/hajj-withdrawals/pages/inbox/hajj-withdrawal-inbox.page";
import {
    HajjWithdrawalAssignedTaskPage
} from "@app/withdrawal/hajj-withdrawals/pages/inbox/hajj-withdrawal-assigned-task.page";
import {
    HajjWithdrawalPooledTaskPage
} from "@app/withdrawal/hajj-withdrawals/pages/inbox/hajj-withdrawal-pooled-task.page";
import {
    HajjWithdrawalArchivedRecordPage
} from "@app/withdrawal/hajj-withdrawals/pages/inbox/hajj-withdrawal-archived-record.page";
import {
    HajjWithdrawalWorkflowPage
} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-workflow.page";
import {
    HajjWithdrawalTaskStarterPage
} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-task-starter.page";
import {
    HousingWithdrawalInboxPage
} from "@app/withdrawal/housing-withdrawals/pages/inbox/housing-withdrawal-inbox.page";
import {
    HousingWithdrawalAssignedTaskPage
} from "@app/withdrawal/housing-withdrawals/pages/inbox/housing-withdrawal-assigned-task.page";
import {
    HousingWithdrawalPooledTaskPage
} from "@app/withdrawal/housing-withdrawals/pages/inbox/housing-withdrawal-pooled-task.page";
import {
    HousingWithdrawalArchivedRecordPage
} from "@app/withdrawal/housing-withdrawals/pages/inbox/housing-withdrawal-archived-record.page";
import {
    HousingWithdrawalWorkflowPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-workflow.page";
import {
    HousingWithdrawalTaskStarterPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-task-starter.page";
import {
    HousingWithdrawalTaskDetailPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-task-detail.page";
import {EligibilityCodeListPage} from "@app/withdrawal/eligibility-codes/pages/eligibility-code-list.page";
import {UniversityCodeListPage} from "@app/withdrawal/university-codes/pages/university-code-list.page";
import {
    WithdrawalConfigurationListPage
} from "@app/withdrawal/withdrawal-configurations/pages/withdrawal-configuration-list.page";
import {
    WithdrawalAmendmentInboxPage
} from "@app/withdrawal/withdrawal-amendments/pages/inbox/withdrawal-amendment-inbox.page";
import {
    WithdrawalAmendmentAssignedTaskPage
} from "@app/withdrawal/withdrawal-amendments/pages/inbox/withdrawal-amendment-assigned-task.page";
import {
    WithdrawalAmendmentPooledTaskPage
} from "@app/withdrawal/withdrawal-amendments/pages/inbox/withdrawal-amendment-pooled-task.page";
import {
    WithdrawalAmendmentArchivedRecordPage
} from "@app/withdrawal/withdrawal-amendments/pages/inbox/withdrawal-amendment-archived-record.page";
import {
    WithdrawalAmendmentWorkflowPage
} from "@app/withdrawal/withdrawal-amendments/pages/workflow/withdrawal-amendment-workflow.page";
import {
    WithdrawalAmendmentTaskStarterPage
} from "@app/withdrawal/withdrawal-amendments/pages/workflow/withdrawal-amendment-task-starter.page";
import {
    WithdrawalAmendmentTaskDetailPage
} from "@app/withdrawal/withdrawal-amendments/pages/workflow/withdrawal-amendment-task-detail.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'eligibility-codes',
            component: EligibilityCodeListPage,
        },
        {
            path: 'university-codes',
            component: UniversityCodeListPage,
        },
        {
            path: 'withdrawal-configurations',
            component: WithdrawalConfigurationListPage,
        },
        {
            path: 'programs',
            component: ProgramListPage,
        },
        {
            path: 'withdrawal-checklists',
            component: WithdrawalChecklistListPage,
        },
        {
            path: 'withdrawal-budgets',
            component: WithdrawalBudgetListPage,
        },
        {
            path: 'withdrawal-budgets/:uuid',
            component: WithdrawalBudgetDetailPage,
        },
        {
            path: 'program-withdrawals/inbox',
            data: {breadcrumb: 'Program Withdrawals'},
            component: ProgramWithdrawalInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: ProgramWithdrawalAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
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
            data: {breadcrumb: 'Program Withdrawals'},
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
            path: 'hajj-withdrawals/inbox',
            data: {breadcrumb: 'Hajj Withdrawals'},
            component: HajjWithdrawalInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: HajjWithdrawalAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: HajjWithdrawalPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: HajjWithdrawalArchivedRecordPage,
                },
            ]
        },
        {
            path: 'hajj-withdrawals/workflow',
            data: {breadcrumb: 'Hajj Withdrawals'},
            component: HajjWithdrawalWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: HajjWithdrawalTaskStarterPage,

                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: HajjWithdrawalTaskDetailPage,
                },
            ]
        },
        {
            path: 'education-withdrawals/inbox',
            data: {breadcrumb: 'Education Withdrawals'},
            component: EducationWithdrawalInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: EducationWithdrawalAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: EducationWithdrawalPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: EducationWithdrawalArchivedRecordPage,
                },
            ]
        },
        {
            path: 'education-withdrawals/workflow',
            data: {breadcrumb: 'Education Withdrawals'},
            component: EducationWithdrawalWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: EducationWithdrawalTaskStarterPage,

                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: EducationWithdrawalTaskDetailPage,
                },
            ]
        },
        {
            path: 'housing-withdrawals/inbox',
            data: {breadcrumb: 'Housing Withdrawals'},
            component: HousingWithdrawalInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: HousingWithdrawalAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: HousingWithdrawalPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: HousingWithdrawalArchivedRecordPage,
                },
            ]
        },
        {
            path: 'housing-withdrawals/workflow',
            data: {breadcrumb: 'Housing Withdrawals'},
            component: HousingWithdrawalWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: HousingWithdrawalTaskStarterPage,

                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: HousingWithdrawalTaskDetailPage,
                },
            ]
        },
        {
            path: 'withdrawal-amendments/inbox',
            data: {breadcrumb: 'Withdrawal Amendments'},
            component: WithdrawalAmendmentInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: WithdrawalAmendmentAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: WithdrawalAmendmentPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: WithdrawalAmendmentArchivedRecordPage,
                },
            ]
        },
        {
            path: 'withdrawal-amendments/workflow',
            data: {breadcrumb: 'Withdrawal Amendments'},
            component: WithdrawalAmendmentWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: WithdrawalAmendmentTaskStarterPage,

                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: WithdrawalAmendmentTaskDetailPage,
                },
            ]
        },
    ])],
    exports: [RouterModule]
})
export class WithdrawalRoutingModule {
}
