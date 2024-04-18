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
import {FiftyWithdrawalInboxPage} from "@app/withdrawal/fifty-withdrawals/pages/inbox/fifty-withdrawal-inbox.page";
import {
    FiftyWithdrawalAssignedTaskPage
} from "@app/withdrawal/fifty-withdrawals/pages/inbox/fifty-withdrawal-assigned-task.page";
import {
    FiftyWithdrawalPooledTaskPage
} from "@app/withdrawal/fifty-withdrawals/pages/inbox/fifty-withdrawal-pooled-task.page";
import {
    FiftyWithdrawalArchivedRecordPage
} from "@app/withdrawal/fifty-withdrawals/pages/inbox/fifty-withdrawal-archived-record.page";
import {
    FiftyWithdrawalWorkflowPage
} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-workflow.page";
import {
    FiftyWithdrawalTaskStarterPage
} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-task-starter.page";
import {
    FiftyWithdrawalTaskDetailPage
} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-task-detail.page";
import {
    VoluntaryWithdrawalInboxPage
} from "@app/withdrawal/voluntary-withdrawals/pages/inbox/voluntary-withdrawal-inbox.page";
import {
    VoluntaryWithdrawalAssignedTaskPage
} from "@app/withdrawal/voluntary-withdrawals/pages/inbox/voluntary-withdrawal-assigned-task.page";
import {
    VoluntaryWithdrawalPooledTaskPage
} from "@app/withdrawal/voluntary-withdrawals/pages/inbox/voluntary-withdrawal-pooled-task.page";
import {
    VoluntaryWithdrawalArchivedRecordPage
} from "@app/withdrawal/voluntary-withdrawals/pages/inbox/voluntary-withdrawal-archived-record.page";
import {
    VoluntaryWithdrawalWorkflowPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-workflow.page";
import {
    VoluntaryWithdrawalTaskStarterPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-task-starter.page";
import {
    VoluntaryWithdrawalTaskDetailPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-task-detail.page";
import {DeathWithdrawalInboxPage} from "@app/withdrawal/death-withdrawals/pages/inbox/death-withdrawal-inbox.page";
import {
    DeathWithdrawalAssignedTaskPage
} from "@app/withdrawal/death-withdrawals/pages/inbox/death-withdrawal-assigned-task.page";
import {
    DeathWithdrawalPooledTaskPage
} from "@app/withdrawal/death-withdrawals/pages/inbox/death-withdrawal-pooled-task.page";
import {
    DeathWithdrawalArchivedRecordPage
} from "@app/withdrawal/death-withdrawals/pages/inbox/death-withdrawal-archived-record.page";
import {
    DeathWithdrawalWorkflowPage
} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-workflow.page";
import {
    DeathWithdrawalTaskStarterPage
} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-task-starter.page";
import {
    DeathWithdrawalTaskDetailPage
} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-task-detail.page";
import {
    DisabilityWithdrawalInboxPage
} from "@app/withdrawal/disability-withdrawals/pages/inbox/disability-withdrawal-inbox.page";
import {
    DisabilityWithdrawalAssignedTaskPage
} from "@app/withdrawal/disability-withdrawals/pages/inbox/disability-withdrawal-assigned-task.page";
import {
    DisabilityWithdrawalPooledTaskPage
} from "@app/withdrawal/disability-withdrawals/pages/inbox/disability-withdrawal-pooled-task.page";
import {
    DisabilityWithdrawalArchivedRecordPage
} from "@app/withdrawal/disability-withdrawals/pages/inbox/disability-withdrawal-archived-record.page";
import {
    DisabilityWithdrawalWorkflowPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-workflow.page";
import {
    DisabilityWithdrawalTaskStarterPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-task-starter.page";
import {
    DisabilityWithdrawalTaskDetailPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-task-detail.page";
import {HajjWithdrawalReportPage} from "@app/withdrawal/hajj-withdrawals/pages/inbox/hajj-withdrawal-report.page";
import {
    RetirementRegulationListPage
} from "@app/withdrawal/retirement-regulations/pages/retirement-regulation-list.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'eligibility-codes',
            data: {breadcrumb: 'Eligibility Codes'},
            component: EligibilityCodeListPage,
        },
        {
            path: 'retirement-regulations',
            data: {breadcrumb: 'Retirement Regulation'},
            component: RetirementRegulationListPage,
        },
        {
            path: 'eos-codes',
            data: {breadcrumb: 'EOS Codes'},
            component: EosCodeListPage,
        },
        {
            path: 'escalation-codes',
            data: {breadcrumb: 'Escalation Codes'},
            component: EscalationCodeListPage,
        },
        {
            path: 'university-codes',
            data: {breadcrumb: 'University Codes'},
            component: UniversityCodeListPage,
        },
        {
            path: 'withdrawal-configurations',
            data: {breadcrumb: 'Withdrawal Configs'},
            component: WithdrawalConfigurationListPage,
        },
        {
            path: 'withdrawal-escalation-configurations',
            data: {breadcrumb: 'Withdrawal Escalation Configs'},
            component: WithdrawalEscalationConfigurationListPage,
        },
        {
            path: 'programs',
            data: {breadcrumb: 'Programs'},
            component: ProgramListPage,
        },
        {
            path: 'withdrawal-checklists',
            data: {breadcrumb: 'Withdrawal Checklist'},
            component: WithdrawalChecklistListPage,
        },
        {
            path: 'withdrawal-budgets',
            data: {breadcrumb: 'Withdrawal Budgets'},
            component: WithdrawalBudgetListPage,
        },
        {
            path: 'withdrawal-budgets/:uuid',
            data: {breadcrumb: 'Withdrawal Budget'},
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
                {
                    path: 'report',
                    data: {breadcrumb: 'Report'},
                    component: HajjWithdrawalReportPage,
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
            path: 'fifty-withdrawals/inbox',
            data: {breadcrumb: 'Fifty Withdrawals'},
            component: FiftyWithdrawalInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: FiftyWithdrawalAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: FiftyWithdrawalPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: FiftyWithdrawalArchivedRecordPage,
                },
            ]
        },
        {
            path: 'fifty-withdrawals/workflow',
            data: {breadcrumb: 'Fifty Withdrawals'},
            component: FiftyWithdrawalWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: FiftyWithdrawalTaskStarterPage,

                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: FiftyWithdrawalTaskDetailPage,
                },
            ]
        },
        {
            path: 'voluntary-withdrawals/inbox',
            data: {breadcrumb: 'Voluntary Withdrawals'},
            component: VoluntaryWithdrawalInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: VoluntaryWithdrawalAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: VoluntaryWithdrawalPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: VoluntaryWithdrawalArchivedRecordPage,
                },
            ]
        },
        {
            path: 'voluntary-withdrawals/workflow',
            data: {breadcrumb: 'Voluntary Withdrawals'},
            component: VoluntaryWithdrawalWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: VoluntaryWithdrawalTaskStarterPage,

                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: VoluntaryWithdrawalTaskDetailPage,
                },
            ]
        },
        {
            path: 'death-withdrawals/inbox',
            data: {breadcrumb: 'Death Withdrawals'},
            component: DeathWithdrawalInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: DeathWithdrawalAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: DeathWithdrawalPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: DeathWithdrawalArchivedRecordPage,
                },
            ]
        },
        {
            path: 'death-withdrawals/workflow',
            data: {breadcrumb: 'Death Withdrawals'},
            component: DeathWithdrawalWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: DeathWithdrawalTaskStarterPage,

                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: DeathWithdrawalTaskDetailPage,
                },
            ]
        },
        {
            path: 'disability-withdrawals/inbox',
            data: {breadcrumb: 'Disability Withdrawals'},
            component: DisabilityWithdrawalInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: DisabilityWithdrawalAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: DisabilityWithdrawalPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: DisabilityWithdrawalArchivedRecordPage,
                },
            ]
        },
        {
            path: 'disability-withdrawals/workflow',
            data: {breadcrumb: 'Disability Withdrawals'},
            component: DisabilityWithdrawalWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: DisabilityWithdrawalTaskStarterPage,

                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: DisabilityWithdrawalTaskDetailPage,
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
