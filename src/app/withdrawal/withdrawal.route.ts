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
import {
    WithdrawalCancellationInboxPage
} from "@app/withdrawal/withdrawal-cancellations/pages/inbox/withdrawal-cancellation-inbox.page";
import {
    WithdrawalCancellationAssignedTaskPage
} from "@app/withdrawal/withdrawal-cancellations/pages/inbox/withdrawal-cancellation-assigned-task.page";
import {
    WithdrawalCancellationPooledTaskPage
} from "@app/withdrawal/withdrawal-cancellations/pages/inbox/withdrawal-cancellation-pooled-task.page";
import {
    WithdrawalCancellationArchivedRecordPage
} from "@app/withdrawal/withdrawal-cancellations/pages/inbox/withdrawal-cancellation-archived-record.page";
import {
    WithdrawalCancellationWorkflowPage
} from "@app/withdrawal/withdrawal-cancellations/pages/workflow/withdrawal-cancellation-workflow.page";
import {
    WithdrawalCancellationTaskStarterPage
} from "@app/withdrawal/withdrawal-cancellations/pages/workflow/withdrawal-cancellation-task-starter.page";
import {
    WithdrawalCancellationTaskDetailPage
} from "@app/withdrawal/withdrawal-cancellations/pages/workflow/withdrawal-cancellation-task-detail.page";
import {EosWithdrawalInboxPage} from "@app/withdrawal/eos-withdrawals/pages/inbox/eos-withdrawal-inbox.page";
import {
    EosWithdrawalAssignedTaskPage
} from "@app/withdrawal/eos-withdrawals/pages/inbox/eos-withdrawal-assigned-task.page";
import {EosWithdrawalPooledTaskPage} from "@app/withdrawal/eos-withdrawals/pages/inbox/eos-withdrawal-pooled-task.page";
import {
    EosWithdrawalArchivedRecordPage
} from "@app/withdrawal/eos-withdrawals/pages/inbox/eos-withdrawal-archived-record.page";
import {EosWithdrawalWorkflowPage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-workflow.page";
import {
    EosWithdrawalTaskStarterPage
} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-task-starter.page";
import {
    EosWithdrawalTaskDetailPage
} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-task-detail.page";
import {
    DormantWithdrawalInboxPage
} from "@app/withdrawal/dormant-withdrawals/pages/inbox/dormant-withdrawal-inbox.page";
import {
    DormantWithdrawalAssignedTaskPage
} from "@app/withdrawal/dormant-withdrawals/pages/inbox/dormant-withdrawal-assigned-task.page";
import {
    DormantWithdrawalPooledTaskPage
} from "@app/withdrawal/dormant-withdrawals/pages/inbox/dormant-withdrawal-pooled-task.page";
import {
    DormantWithdrawalArchivedRecordPage
} from "@app/withdrawal/dormant-withdrawals/pages/inbox/dormant-withdrawal-archived-record.page";
import {
    DormantWithdrawalWorkflowPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-workflow.page";
import {
    DormantWithdrawalTaskStarterPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-task-starter.page";
import {
    DormantWithdrawalTaskDetailPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-task-detail.page";
import {EosCodeListPage} from "@app/withdrawal/eos-codes/pages/eos-code-list.page";
import {EscalationCodeListPage} from "@app/withdrawal/escalation-codes/pages/escalation-code-list.page";
import {
    WithdrawalEscalationConfigurationListPage
} from "@app/withdrawal/withdrawal-escalation-configurations/pages/withdrawal-escalation-configuration-list.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'eligibility-codes',
            component: EligibilityCodeListPage,
        },
        {
            path: 'eos-codes',
            component: EosCodeListPage,
        },
        {
            path: 'escalation-codes',
            component: EscalationCodeListPage,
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
            path: 'withdrawal-escalation-configurations',
            component: WithdrawalEscalationConfigurationListPage,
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
            path: 'eos-withdrawals/inbox',
            data: {breadcrumb: 'Eos Withdrawals'},
            component: EosWithdrawalInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: EosWithdrawalAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: EosWithdrawalPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: EosWithdrawalArchivedRecordPage,
                },
            ]
        },
        {
            path: 'eos-withdrawals/workflow',
            data: {breadcrumb: 'Eos Withdrawals'},
            component: EosWithdrawalWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: EosWithdrawalTaskStarterPage,

                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: EosWithdrawalTaskDetailPage,
                },
            ]
        },
        {
            path: 'dormant-withdrawals/inbox',
            data: {breadcrumb: 'Dormant Withdrawals'},
            component: DormantWithdrawalInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: DormantWithdrawalAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: DormantWithdrawalPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: DormantWithdrawalArchivedRecordPage,
                },
            ]
        },
        {
            path: 'dormant-withdrawals/workflow',
            data: {breadcrumb: 'Dormant Withdrawals'},
            component: DormantWithdrawalWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: DormantWithdrawalTaskStarterPage,

                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: DormantWithdrawalTaskDetailPage,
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
        {
            path: 'withdrawal-cancellations/inbox',
            data: {breadcrumb: 'Withdrawal Cancellations'},
            component: WithdrawalCancellationInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: WithdrawalCancellationAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: WithdrawalCancellationPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: WithdrawalCancellationArchivedRecordPage,
                },
            ]
        },
        {
            path: 'withdrawal-cancellations/workflow',
            data: {breadcrumb: 'Withdrawal Cancellations'},
            component: WithdrawalCancellationWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: WithdrawalCancellationTaskStarterPage,

                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: WithdrawalCancellationTaskDetailPage,
                },
            ]
        },
    ])],
    exports: [RouterModule]
})
export class WithdrawalRoutingModule {
}
