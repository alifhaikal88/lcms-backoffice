import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {ContributorListPage} from "@app/registry/contributors/pages/contributor-list.page";
import {
    ContributorJournalAssignedTaskPage
} from "@app/registry/contributor-journals/pages/inbox/contributor-journal-assigned-task.page";
import {
    ContributorJournalPooledTaskPage
} from "@app/registry/contributor-journals/pages/inbox/contributor-journal-pooled-task.page";
import {
    ContributorJournalTaskStarterPage
} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-task-starter.page";
import {
    ContributorJournalTaskDetailPage
} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-task-detail.page";
import {ContributorDetailPage} from "@app/registry/contributors/pages/contributor-detail.page";
import {
    ContributorJournalInboxPage
} from "@app/registry/contributor-journals/pages/inbox/contributor-journal-inbox.page";
import {
    ContributorJournalArchivedRecordPage
} from "@app/registry/contributor-journals/pages/inbox/contributor-journal-archived-record.page";
import {ContributionCodeListPage} from "@app/registry/contribution-codes/pages/contribution-code-list.page";
import {
    ContributorRevisionAssignedTaskPage
} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-assigned-task.page";
import {
    ContributorRevisionArchivedRecordPage
} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-archived-record.page";
import {
    ContributorRevisionInboxPage
} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-inbox.page";
import {
    ContributorRevisionPooledTaskPage
} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-pooled-task.page";
import {PositionCodeListPage} from "@app/registry/position-codes/pages/position-code-list.page";
import {UnitCodeListPage} from "@app/registry/unit-codes/pages/unit-code-list.page";
import {SectionCodeListPage} from "@app/registry/section-codes/pages/section-code-list.page";
import {
    ContributionRevisionAssignedTaskPage
} from "@app/registry/contribution-revisions/pages/inbox/contribution-revision-assigned-task.page";
import {
    ContributionRevisionInboxPage
} from "@app/registry/contribution-revisions/pages/inbox/contribution-revision-inbox.page";
import {
    ContributionRevisionArchivedRecordPage
} from "@app/registry/contribution-revisions/pages/inbox/contribution-revision-archived-record.page";
import {
    ContributionRevisionPooledTaskPage
} from "@app/registry/contribution-revisions/pages/inbox/contribution-revision-pooled-task.page";
import {
    ContributorJournalWorkflowPage
} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-workflow.page";
import {
    ContributorRevisionTaskStarterPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-task-starter.page";
import {
    ContributorRevisionTaskDetailPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-task-detail.page";
import {
    ContributionRevisionTaskStarterPage
} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-task-starter.page";
import {
    ContributionRevisionTaskDetailPage
} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-task-detail.page";
import {
    ContributionRevisionWorkflowPage
} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-workflow.page";
import {
    ContributorRevisionWorkflowPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-workflow.page";

@NgModule({
    imports: [RouterModule.forChild([
            {
                path: 'section-codes',
                data: {breadcrumb: 'Section Code List'},
                component: SectionCodeListPage
            },
            {
                path: 'unit-codes',
                data: {breadcrumb: 'Unit Code List'},
                component: UnitCodeListPage
            },
            {
                path: 'position-codes',
                data: {breadcrumb: 'Position Code List'},
                component: PositionCodeListPage
            },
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
                path: 'contributor-revisions/inbox',
                data: {breadcrumb: 'Contributor Revisions'},
                component: ContributorRevisionInboxPage,
                children: [
                    {
                        path: '',
                        redirectTo: 'assigned',
                        pathMatch: 'full'
                    },
                    {
                        path: 'assigned',
                        data: {breadcrumb: 'Assigned Tasks'},
                        component: ContributorRevisionAssignedTaskPage,
                    },
                    {
                        path: 'pooled',
                        data: {breadcrumb: 'Pooled Tasks'},
                        component: ContributorRevisionPooledTaskPage,
                    },
                    {
                        path: 'archived',
                        data: {breadcrumb: 'Archived Tasks'},
                        component: ContributorRevisionArchivedRecordPage,
                    },
                ]

            },
            {
                path: 'contributor-revisions/workflow',
                data: {breadcrumb: 'Contributor Revisions'},
                component: ContributorRevisionWorkflowPage,
                children: [
                    {
                        path: 'new',
                        data: {breadcrumb: 'Start Task'},
                        component: ContributorRevisionTaskStarterPage,
                    },
                    {
                        path: 'task/:taskId',
                        data: {breadcrumb: 'Task Detail'},
                        component: ContributorRevisionTaskDetailPage,
                    },
                ]
            },
            {
                path: 'contribution-revisions/inbox',
                data: {breadcrumb: 'Contribution Revisions'},
                component: ContributionRevisionInboxPage,
                children: [
                    {
                        path: '',
                        redirectTo: 'assigned',
                        pathMatch: 'full'
                    },
                    {
                        path: 'assigned',
                        data: {breadcrumb: 'Assigned Tasks'},
                        component: ContributionRevisionAssignedTaskPage,
                    },
                    {
                        path: 'pooled',
                        data: {breadcrumb: 'Pooled Tasks'},
                        component: ContributionRevisionPooledTaskPage,
                    },
                    {
                        path: 'archived',
                        data: {breadcrumb: 'Archived Tasks'},
                        component: ContributionRevisionArchivedRecordPage,
                    },
                ]
            },
            {
                path: 'contribution-revisions/workflow',
                data: {breadcrumb: 'Contribution Revisions'},
                component: ContributionRevisionWorkflowPage,
                children: [
                    {
                        path: 'new',
                        data: {breadcrumb: 'Start Task'},
                        component: ContributionRevisionTaskStarterPage,

                    },
                    {
                        path: 'task/:taskId',
                        data: {breadcrumb: 'Task Detail'},
                        component: ContributionRevisionTaskDetailPage,
                    },
                ]
            },

        ]
    )],
    exports: [RouterModule]
})
export class RegistryRoutingModule {
}
