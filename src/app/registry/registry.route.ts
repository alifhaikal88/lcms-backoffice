import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {ContributorListPage} from "@app/registry/contributors/pages/contributor-list.page";
import {ContributorDetailPage} from "@app/registry/contributors/pages/contributor-detail.page";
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
import {RankCodeListPage} from "@app/registry/rank-codes/pages/rank-code-list.page";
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
import {ContributorAccountListPage} from "@app/registry/contributor-accounts/pages/contributor-account-list.page";
import {ContributorAccountDetailPage} from "@app/registry/contributor-accounts/pages/contributor-account-detail.page";
import {
    ContributorAccountPredormantListPage
} from "@app/registry/contributor-accounts/pages/contributor-account-predormant-list.page";
import {
    ContributorAccountDormantListPage
} from "@app/registry/contributor-accounts/pages/contributor-account-dormant-list.page";
import {RevisionCodeListPage} from "@app/registry/revision-codes/pages/revision-code-list.page";
import {ContributorServiceListPage} from "@app/registry/contributor-services/pages/contributor-service-list.page";
import {ContributorServiceDetailPage} from "@app/registry/contributor-services/pages/contributor-service-detail.page";
import {DischargeCodeListPage} from "@app/registry/discharge-codes/pages/discharge-code-list.page";
import {EosCodeListPage} from "@app/registry/eos-codes/pages/eos-code-list.page";
import {HajjWithdrawalReportPage} from "@app/withdrawal/hajj-withdrawals/pages/inbox/hajj-withdrawal-report.page";
import {
    ContributionRevisionReportPage
} from "@app/registry/contribution-revisions/pages/inbox/contribution-revision-report.page";
import {
    ContributorRevisionReportPage
} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-report.page";
import {InstructionCodeListPage} from "@app/registry/instruction-codes/pages/instruction-code-list.page";
import {
    ContributionInstructionListPage
} from "@app/registry/contribution-instructions/pages/contribution-instruction-list.page";

@NgModule({
    imports: [RouterModule.forChild([
            {
                path: 'discharge-codes',
                data: {breadcrumb: 'Discharge Code'},
                component: DischargeCodeListPage,
            },
            {
                path: 'eos-codes',
                data: {breadcrumb: 'EOS Codes'},
                component: EosCodeListPage,
            },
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
                path: 'rank-codes',
                data: {breadcrumb: 'Rank Code List'},
                component: RankCodeListPage
            },
            {
                path: 'revision-codes',
                data: {breadcrumb: 'Dormant Code List'},
                component: RevisionCodeListPage
            },
            {
                path: 'instruction-codes',
                data: {breadcrumb: 'Instruction Code List'},
                component: InstructionCodeListPage
            },
            {
                path: 'contribution-codes',
                data: {breadcrumb: 'Contribution Code List'},
                component: ContributionCodeListPage
            },
            {
                path: 'contributors',
                data: {breadcrumb: 'ATM Members List'},
                component: ContributorListPage
            },
            {
                path: 'contributors/:uuid',
                data: {breadcrumb: 'Contributor Detail'},
                component: ContributorDetailPage
            },
            {
                path: 'contributor-services',
                data: {breadcrumb: 'Contributor Services List'},
                component: ContributorServiceListPage
            },
            {
                path: 'contributor-services/:uuid',
                data: {breadcrumb: 'Contributor Service Detail'},
                component: ContributorServiceDetailPage
            },
            {
                path: 'contributor-accounts',
                data: {breadcrumb: 'Contributor Accounts List'},
                component: ContributorAccountListPage
            },
            {
                path: 'predormant-contributor-accounts',
                data: {breadcrumb: 'Predormant Contributor Accounts List'},
                component: ContributorAccountPredormantListPage
            },
            {
                path: 'dormant-contributor-accounts',
                data: {breadcrumb: 'Dormant Contributor Accounts List'},
                component: ContributorAccountDormantListPage
            },
            {
                path: 'contributor-accounts/:uuid',
                data: {breadcrumb: 'Contributor Account Detail'},
                component: ContributorAccountDetailPage
            },
            {
                path: 'contribution-instructions',
                data: {breadcrumb: 'Contributor Instruction List'},
                component: ContributionInstructionListPage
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
                        data: {breadcrumb: 'My Tasks'},
                        component: ContributorRevisionAssignedTaskPage,
                    },
                    {
                        path: 'pooled',
                        data: {breadcrumb: 'Open Tasks'},
                        component: ContributorRevisionPooledTaskPage,
                    },
                    {
                        path: 'archived',
                        data: {breadcrumb: 'Archived Tasks'},
                        component: ContributorRevisionArchivedRecordPage,
                    },
                    {
                        path: 'report',
                        data: {breadcrumb: 'Report'},
                        component: ContributorRevisionReportPage,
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
                        data: {breadcrumb: 'My Tasks'},
                        component: ContributionRevisionAssignedTaskPage,
                    },
                    {
                        path: 'pooled',
                        data: {breadcrumb: 'Open Tasks'},
                        component: ContributionRevisionPooledTaskPage,
                    },
                    {
                        path: 'archived',
                        data: {breadcrumb: 'Archived Tasks'},
                        component: ContributionRevisionArchivedRecordPage,
                    },
                    {
                        path: 'report',
                        data: {breadcrumb: 'Report'},
                        component: ContributionRevisionReportPage,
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
