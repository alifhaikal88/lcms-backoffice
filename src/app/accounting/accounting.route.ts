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

@NgModule({
    imports: [RouterModule.forChild([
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
                        data: {breadcrumb: 'Assigned Tasks'},
                        component: ContributorJournalAssignedTaskPage,
                    },
                    {
                        path: 'pooled',
                        data: {breadcrumb: 'Pooled Tasks'},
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
                        data: {breadcrumb: 'Assigned Tasks'},
                        component: YearlyClosingAssignedTaskPage,
                    },
                    {
                        path: 'pooled',
                        data: {breadcrumb: 'Pooled Tasks'},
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
                        data: {breadcrumb: 'Assigned Tasks'},
                        component: MonthlyClosingAssignedTaskPage,
                    },
                    {
                        path: 'pooled',
                        data: {breadcrumb: 'Pooled Tasks'},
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
        ]
    )],
    exports: [RouterModule]
})
export class AccountingRoutingModule {
}
