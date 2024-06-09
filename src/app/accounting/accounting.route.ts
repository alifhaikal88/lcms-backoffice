import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {
    ContributorJournalInboxPage
} from "@app/accounting/contributor-journals/pages/inbox/contributor-journal-inbox.page";
import {
    ContributorJournalAssignedTaskPage
} from "@app/accounting/contributor-journals/pages/inbox/contributor-journal-assigned-task.page";
import {
    ContributorJournalPooledTaskPage
} from "@app/accounting/contributor-journals/pages/inbox/contributor-journal-pooled-task.page";
import {
    ContributorJournalArchivedRecordPage
} from "@app/accounting/contributor-journals/pages/inbox/contributor-journal-archived-record.page";
import {
    ContributorJournalWorkflowPage
} from "@app/accounting/contributor-journals/pages/workflow/contributor-journal-workflow.page";
import {
    ContributorJournalTaskStarterPage
} from "@app/accounting/contributor-journals/pages/workflow/contributor-journal-task-starter.page";
import {
    ContributorJournalTaskDetailPage
} from "@app/accounting/contributor-journals/pages/workflow/contributor-journal-task-detail.page";
import {MonthlyClosingInboxPage} from "@app/accounting/monthly-closings/pages/inbox/monthly-closing-inbox.page";
import {
    MonthlyClosingAssignedTaskPage
} from "@app/accounting/monthly-closings/pages/inbox/monthly-closing-assigned-task.page";
import {
    MonthlyClosingPooledTaskPage
} from "@app/accounting/monthly-closings/pages/inbox/monthly-closing-pooled-task.page";
import {
    MonthlyClosingArchivedRecordPage
} from "@app/accounting/monthly-closings/pages/inbox/monthly-closing-archived-record.page";
import {
    MonthlyClosingWorkflowPage
} from "@app/accounting/monthly-closings/pages/workflow/monthly-closing-workflow.page";
import {
    MonthlyClosingTaskStarterPage
} from "@app/accounting/monthly-closings/pages/workflow/monthly-closing-task-starter.page";
import {
    MonthlyClosingTaskDetailPage
} from "@app/accounting/monthly-closings/pages/workflow/monthly-closing-task-detail.page";
import {
    YearlyClosingTaskDetailPage
} from "@app/accounting/yearly-closings/pages/workflow/yearly-closing-task-detail.page";
import {YearlyClosingInboxPage} from "@app/accounting/yearly-closings/pages/inbox/yearly-closing-inbox.page";
import {
    YearlyClosingAssignedTaskPage
} from "@app/accounting/yearly-closings/pages/inbox/yearly-closing-assigned-task.page";
import {YearlyClosingPooledTaskPage} from "@app/accounting/yearly-closings/pages/inbox/yearly-closing-pooled-task.page";
import {
    YearlyClosingArchivedRecordPage
} from "@app/accounting/yearly-closings/pages/inbox/yearly-closing-archived-record.page";
import {YearlyClosingWorkflowPage} from "@app/accounting/yearly-closings/pages/workflow/yearly-closing-workflow.page";
import {
    YearlyClosingTaskStarterPage
} from "@app/accounting/yearly-closings/pages/workflow/yearly-closing-task-starter.page";
import {
    GazetteDeclarationInboxPage
} from "@app/accounting/gazette-declarations/pages/inbox/gazette-declaration-inbox.page";
import {
    GazetteDeclarationAssignedTaskPage
} from "@app/accounting/gazette-declarations/pages/inbox/gazette-declaration-assigned-task.page";
import {
    GazetteDeclarationPooledTaskPage
} from "@app/accounting/gazette-declarations/pages/inbox/gazette-declaration-pooled-task.page";
import {
    GazetteDeclarationArchivedRecordPage
} from "@app/accounting/gazette-declarations/pages/inbox/gazette-declaration-archived-record.page";
import {
    GazetteDeclarationReportPage
} from "@app/accounting/gazette-declarations/pages/inbox/gazette-declaration-report.page";
import {
    GazetteDeclarationWorkflowPage
} from "@app/accounting/gazette-declarations/pages/workflow/gazette-declaration-workflow.page";
import {
    GazetteDeclarationTaskStarterPage
} from "@app/accounting/gazette-declarations/pages/workflow/gazette-declaration-task-starter.page";
import {
    GazetteDeclarationTaskDetailPage
} from "@app/accounting/gazette-declarations/pages/workflow/gazette-declaration-task-detail.page";
import {
    ContributorAccountRolloverTaskStarterPage
} from "@app/accounting/contributor-account-rollovers/pages/workflow/contributor-account-rollover-task-starter.page";
import {
    ContributorAccountRolloverInboxPage
} from "@app/accounting/contributor-account-rollovers/pages/inbox/contributor-account-rollover-inbox.page";
import {
    ContributorAccountRolloverAssignedTaskPage
} from "@app/accounting/contributor-account-rollovers/pages/inbox/contributor-account-rollover-assigned-task.page";
import {
    ContributorAccountRolloverPooledTaskPage
} from "@app/accounting/contributor-account-rollovers/pages/inbox/contributor-account-rollover-pooled-task.page";
import {
    ContributorAccountRolloverArchivedRecordPage
} from "@app/accounting/contributor-account-rollovers/pages/inbox/contributor-account-rollover-archived-record.page";
import {
    ContributorAccountRolloverWorkflowPage
} from "@app/accounting/contributor-account-rollovers/pages/workflow/contributor-account-rollover-workflow.page";
import {
    ContributorAccountRolloverTaskDetailPage
} from "@app/accounting/contributor-account-rollovers/pages/workflow/contributor-account-rollover-task-detail.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'contributor-account-rollovers/inbox',
            data: {breadcrumb: 'Contributor Account Rollovers'},
            component: ContributorAccountRolloverInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: ContributorAccountRolloverAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: ContributorAccountRolloverPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: ContributorAccountRolloverArchivedRecordPage,
                },
            ]

        },
        {
            path: 'contributor-account-rollovers/workflow',
            data: {breadcrumb: 'Contributor Account Rollover'},
            component: ContributorAccountRolloverWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: ContributorAccountRolloverTaskStarterPage,
                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: ContributorAccountRolloverTaskDetailPage,
                },
            ]

        },
            {
                path: 'contributor-journals/inbox',
                data: {breadcrumb: 'Contributor Journals'},
                component: ContributorJournalInboxPage,
                children: [
                    {
                        path: '',
                        redirectTo: 'assigned',
                        pathMatch: 'full'
                    },
                    {
                        path: 'assigned',
                        data: {breadcrumb: 'My Tasks'},
                        component: ContributorJournalAssignedTaskPage,
                    },
                    {
                        path: 'pooled',
                        data: {breadcrumb: 'Open Tasks'},
                        component: ContributorJournalPooledTaskPage,
                    },
                    {
                        path: 'archived',
                        data: {breadcrumb: 'Archived Tasks'},
                        component: ContributorJournalArchivedRecordPage,
                    },
                ]

            },
            {
                path: 'contributor-journals/workflow',
                data: {breadcrumb: 'Contributor Journals'},
                component: ContributorJournalWorkflowPage,
                children: [
                    {
                        path: 'new',
                        data: {breadcrumb: 'Start Task'},
                        component: ContributorJournalTaskStarterPage,
                    },
                    {
                        path: 'task/:taskId',
                        data: {breadcrumb: 'Task Detail'},
                        component: ContributorJournalTaskDetailPage,
                    },
                ]

            },
            {
                path: 'yearly-closings/inbox',
                data: {breadcrumb: 'Yearly Closings'},
                component: YearlyClosingInboxPage,
                children: [
                    {
                        path: '',
                        redirectTo: 'assigned',
                        pathMatch: 'full'
                    },
                    {
                        path: 'assigned',
                        data: {breadcrumb: 'My Tasks'},
                        component: YearlyClosingAssignedTaskPage,
                    },
                    {
                        path: 'pooled',
                        data: {breadcrumb: 'Open Tasks'},
                        component: YearlyClosingPooledTaskPage,
                    },
                    {
                        path: 'archived',
                        data: {breadcrumb: 'Archived Tasks'},
                        component: YearlyClosingArchivedRecordPage,
                    },
                ]

            },
            {
                path: 'yearly-closings/workflow',
                data: {breadcrumb: 'Yearly Closings'},
                component: YearlyClosingWorkflowPage,
                children: [
                    {
                        path: 'new',
                        data: {breadcrumb: 'Start Task'},
                        component: YearlyClosingTaskStarterPage,
                    },
                    {
                        path: 'task/:taskId',
                        data: {breadcrumb: 'Task Detail'},
                        component: YearlyClosingTaskDetailPage,
                    },
                ]

            },
            {
                path: 'monthly-closings/inbox',
                data: {breadcrumb: 'Monthly Closings'},
                component: MonthlyClosingInboxPage,
                children: [
                    {
                        path: '',
                        redirectTo: 'assigned',
                        pathMatch: 'full'
                    },
                    {
                        path: 'assigned',
                        data: {breadcrumb: 'My Tasks'},
                        component: MonthlyClosingAssignedTaskPage,
                    },
                    {
                        path: 'pooled',
                        data: {breadcrumb: 'Open Tasks'},
                        component: MonthlyClosingPooledTaskPage,
                    },
                    {
                        path: 'archived',
                        data: {breadcrumb: 'Archived Tasks'},
                        component: MonthlyClosingArchivedRecordPage,
                    },
                ]

            },
            {
                path: 'monthly-closings/workflow',
                data: {breadcrumb: 'Monthly Closings'},
                component: MonthlyClosingWorkflowPage,
                children: [
                    {
                        path: 'new',
                        data: {breadcrumb: 'Start Task'},
                        component: MonthlyClosingTaskStarterPage,
                    },
                    {
                        path: 'task/:taskId',
                        data: {breadcrumb: 'Task Detail'},
                        component: MonthlyClosingTaskDetailPage,
                    },
                ]
            },
            {
                path: 'gazette-declarations/inbox',
                data: {breadcrumb: 'Gazette Declaration'},
                component: GazetteDeclarationInboxPage,
                children: [
                    {
                        path: '',
                        redirectTo: 'assigned',
                        pathMatch: 'full'
                    },
                    {
                        path: 'assigned',
                        data: {breadcrumb: 'My Tasks'},
                        component: GazetteDeclarationAssignedTaskPage,
                    },
                    {
                        path: 'pooled',
                        data: {breadcrumb: 'Open Tasks'},
                        component: GazetteDeclarationPooledTaskPage,
                    },
                    {
                        path: 'archived',
                        data: {breadcrumb: 'Archived Tasks'},
                        component: GazetteDeclarationArchivedRecordPage,
                    },
                    {
                        path: 'report',
                        data: {breadcrumb: 'Reports'},
                        component: GazetteDeclarationReportPage,
                    },
                ]
            },
            {
                path: 'gazette-declarations/workflow',
                data: {breadcrumb: 'Gazette Declaration'},
                component: GazetteDeclarationWorkflowPage,
                children: [
                    {
                        path: 'new',
                        data: {breadcrumb: 'Start Task'},
                        component: GazetteDeclarationTaskStarterPage,
                    },
                    {
                        path: 'task/:taskId',
                        data: {breadcrumb: 'Task Detail'},
                        component: GazetteDeclarationTaskDetailPage,
                    },
                ]

            },
        ]
    )],
    exports: [RouterModule]
})
export class AccountingRoutingModule {
}
