import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {
    DividendCalculationInboxPage
} from "@app/dividend/dividend-calculations/pages/inbox/dividend-calculation-inbox.page";
import {
    DividendCalculationAssignedTaskPage
} from "@app/dividend/dividend-calculations/pages/inbox/dividend-calculation-assigned-task.page";
import {
    DividendCalculationPooledTaskPage
} from "@app/dividend/dividend-calculations/pages/inbox/dividend-calculation-pooled-task.page";
import {
    DividendCalculationArchivedRecordPage
} from "@app/dividend/dividend-calculations/pages/inbox/dividend-calculation-archived-record.page";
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
    ContributorAccountCandidateListPage
} from "@app/dividend/contributor-account-candidates/pages/contributor-account-candidate-list.page";
import {ContributionListPage} from "@app/deposit/contributions/pages/contribution-list.page";
import {DividendListPage} from "@app/dividend/dividends/pages/dividend-list.page";
import {DividendDetailPage} from "@app/dividend/dividends/pages/dividend-detail.page";

@NgModule({
    imports: [RouterModule.forChild([
            {
                path: 'contributor-account-candidates',
                data: {breadcrumb: 'Dividend Candidates'},
                component: ContributorAccountCandidateListPage,
            },
            {
                path: 'dividend-calculations/inbox',
                data: {breadcrumb: 'Dividend Calculation'},
                component: DividendCalculationInboxPage,
                children: [
                    {
                        path: '',
                        redirectTo: 'assigned',
                        pathMatch: 'full'
                    },
                    {
                        path: 'assigned',
                        data: {breadcrumb: 'My Tasks'},
                        component: DividendCalculationAssignedTaskPage,
                    },
                    {
                        path: 'pooled',
                        data: {breadcrumb: 'Open Tasks'},
                        component: DividendCalculationPooledTaskPage,
                    },
                    {
                        path: 'archived',
                        data: {breadcrumb: 'Archived Tasks'},
                        component: DividendCalculationArchivedRecordPage,
                    },
                ]
            },
            {
                path: 'dividend-calculations/workflow',
                data: {breadcrumb: 'Dividend Calculation'},
                component: DividendCalculationWorkflowPage,
                children: [
                    {
                        path: 'new',
                        data: {breadcrumb: 'Start Task'},
                        component: DividendCalculationTaskStarterPage,
                    },
                    {
                        path: 'task/:taskId',
                        data: {breadcrumb: 'Task Detail'},
                        component: DividendCalculationTaskDetailPage,
                    },
                ]
            },
            {
                path: 'dividends',
                data: {breadcrumb: 'Dividend List'},
                component: DividendListPage
            },
            {
                path: 'dividends/:uuid',
                data: {breadcrumb: 'Dividend Detail'},
                component: DividendDetailPage
            },

        ]
    )],
    exports: [RouterModule]
})
export class DividendRoutingModule {
}
