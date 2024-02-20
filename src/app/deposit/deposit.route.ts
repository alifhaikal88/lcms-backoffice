import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {ContributionListPage} from "@app/deposit/contributions/pages/contribution-list.page";
import {ContributionChannelListPage} from "@app/deposit/contribution-channels/pages/contribution-channel-list.page";
import {
    ContributionChannelProcessorListPage
} from "@app/deposit/contribution-channel-processors/pages/contribution-channel-processor-list.page";
import {
    ContributionChannelProcessorDetailPage
} from "@app/deposit/contribution-channel-processors/pages/contribution-channel-processor-detail.page";
import {
    ContributionVerificationWorkflowPage
} from "@app/deposit/contribution-verifications/pages/workflow/contribution-verification-workflow.page";
import {
    ContributionVerificationInboxPage
} from "@app/deposit/contribution-verifications/pages/inbox/contribution-verification-inbox.page";
import {
    ContributionVerificationAssignedTaskPage
} from "@app/deposit/contribution-verifications/pages/inbox/contribution-verification-assigned-task.page";
import {
    ContributionVerificationPooledTaskPage
} from "@app/deposit/contribution-verifications/pages/inbox/contribution-verification-pooled-task.page";
import {
    ContributionVerificationArchivedRecordPage
} from "@app/deposit/contribution-verifications/pages/inbox/contribution-verification-archived-record.page";
import {
    ContributionVerificationTaskStarterPage
} from "@app/deposit/contribution-verifications/pages/workflow/contribution-verification-task-starter.page";
import {
    ContributionVerificationTaskDetailPage
} from "@app/deposit/contribution-verifications/pages/workflow/contribution-verification-task-detail.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'contributions',
            data: {breadcrumb: 'Contribution List'},
            component: ContributionListPage
        },
        {
            path: 'contribution-channel-processors',
            data: {breadcrumb: 'Contribution Channel Processor List'},
            component: ContributionChannelProcessorListPage
        },
        {
            path: 'contribution-channel-processors/:uuid',
            data: {breadcrumb: 'Contribution Channel Processor Detail'},
            component: ContributionChannelProcessorDetailPage
        },
        {
            path: 'contribution-channels',
            data: {breadcrumb: 'Contribution Channel List'},
            component: ContributionChannelListPage
        },
        {
            path: 'contribution-verifications/inbox',
            data: {breadcrumb: 'Contribution Verifications'},
            component: ContributionVerificationInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'Assigned Tasks'},
                    component: ContributionVerificationAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Pooled Tasks'},
                    component: ContributionVerificationPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: ContributionVerificationArchivedRecordPage,
                },
            ]
        },
        {
            path: 'contribution-verifications/workflow',
            data: {breadcrumb: 'Contribution Verifications'},
            component: ContributionVerificationWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: ContributionVerificationTaskStarterPage,

                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: ContributionVerificationTaskDetailPage,
                },
            ]
        },

    ])],
    exports: [RouterModule]
})
export class DepositRoutingModule {
}
