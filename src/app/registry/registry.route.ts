import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {ContributorListPage} from "@app/registry/contributors/pages/contributor-list.page";
import {ContributorJournalAssignedTaskPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-assigned-task.page";
import {ContributorJournalPooledTaskPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-pooled-task.page";
import {ContributorJournalTaskNewPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-task-new.page";
import {ContributorJournalTaskDetailPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-task-detail.page";
import {ContributorDetailPage} from "@app/registry/contributors/pages/contributor-detail.page";

@NgModule({
    imports: [RouterModule.forChild([
        {path: 'contributors', data: { breadcrumb: 'List' }, component: ContributorListPage},
        {path: 'contributors/:uuid', data: { breadcrumb: 'Detail' }, component: ContributorDetailPage},
        {
            path: 'contributor-journals/assigned',
            component: ContributorJournalAssignedTaskPage,
        },
        {
            path: 'contributor-journals/pooled',
            component: ContributorJournalPooledTaskPage,
        },
        {
            path: 'contributor-journals/task/new',
            component: ContributorJournalTaskNewPage,
        },
        {
            path: 'contributor-journals/task/:taskId',
            component: ContributorJournalTaskDetailPage,
        },
    ])],
    exports: [RouterModule]
})
export class RegistryRoutingModule {
}
