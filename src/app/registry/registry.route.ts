import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {ContributorListPage} from "@app/registry/contributors/pages/contributor-list.page";
import {ContributorJournalAssignedTaskPage} from "@app/registry/contributor-journals/pages/inbox/contributor-journal-assigned-task.page";
import {ContributorJournalPooledTaskPage} from "@app/registry/contributor-journals/pages/inbox/contributor-journal-pooled-task.page";
import {ContributorJournalTaskNewPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-task-new.page";
import {ContributorJournalTaskDetailPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-task-detail.page";
import {ContributorDetailPage} from "@app/registry/contributors/pages/contributor-detail.page";
import {ContributorJournalInboxPage} from "@app/registry/contributor-journals/pages/inbox/contributor-journal-inbox.page";
import {ContributorJournalWorkflowPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-workflow.page";
import {ContributorJournalArchivedRecordPage} from "@app/registry/contributor-journals/pages/inbox/contributor-journal-archived-record.page";
import {BankCodeListPage} from "@app/common/bank-codes/pages/bank-code-list.page";
import {ContributionCodeListPage} from "@app/registry/contribution-codes/pages/contribution-code-list.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'contribution-codes',
            data: {breadcrumb: 'Contribution Code List'},
            component: ContributionCodeListPage
        },
        {
            path: 'contributors',
            data: {breadcrumb: 'Contributor List'},
            component: ContributorListPage
        },
        {
            path: 'contributors/:uuid',
            data: {breadcrumb: 'Contributor Detail'},
            component: ContributorDetailPage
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
            path: 'contributor-journals/task',
            data: {breadcrumb: 'Contributor Journals'},
            component: ContributorJournalWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'New Task'},
                    component: ContributorJournalTaskNewPage,
                },
                {
                    path: ':taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: ContributorJournalTaskDetailPage,
                },
            ]

        },
    ])],
    exports: [RouterModule]
})
export class RegistryRoutingModule {
}
