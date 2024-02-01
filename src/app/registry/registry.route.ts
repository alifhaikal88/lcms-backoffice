import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {ContributorListPage} from "@app/registry/contributors/pages/contributor-list.page";
import {ContributorJournalAssignedTaskPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-assigned-task.page";
import {ContributorJournalPooledTaskPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-pooled-task.page";
import {ContributorJournalTaskNewPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-task-new.page";
import {ContributorJournalTaskDetailPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-task-detail.page";
import {ContributorDetailPage} from "@app/registry/contributors/pages/contributor-detail.page";
import {ContributorJournalIndexPage} from "@app/registry/contributor-journals/pages/contributor-journal-index.page";

@NgModule({
    imports: [RouterModule.forChild([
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
            path: 'contributor-journals',
            data: {breadcrumb: 'Contributor Journals'},
            component: ContributorJournalIndexPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'Assigned Task'},
                    component: ContributorJournalAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Pooled Task'},
                    component: ContributorJournalPooledTaskPage,
                },
                {
                    path: 'task/new',
                    data: {breadcrumb: 'New Task'},
                    component: ContributorJournalTaskNewPage,
                },
                {
                    path: 'task/:taskId',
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
