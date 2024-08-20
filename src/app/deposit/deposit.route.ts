import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {ContributionListPage} from "@app/deposit/contributions/pages/contribution-list.page";
import {ContributionChannelListPage} from "@app/deposit/contribution-channels/pages/contribution-channel-list.page";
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
import {
    ContributionRejectionInboxPage
} from "@app/deposit/contribution-rejections/pages/inbox/contribution-rejection-inbox.page";
import {
    ContributionRejectionAssignedTaskPage
} from "@app/deposit/contribution-rejections/pages/inbox/contribution-rejection-assigned-task.page";
import {
    ContributionRejectionPooledTaskPage
} from "@app/deposit/contribution-rejections/pages/inbox/contribution-rejection-pooled-task.page";
import {
    ContributionRejectionArchivedRecordPage
} from "@app/deposit/contribution-rejections/pages/inbox/contribution-rejection-archived-record.page";
import {
    ContributionRejectionWorkflowPage
} from "@app/deposit/contribution-rejections/pages/workflow/contribution-rejection-workflow.page";
import {
    ContributionRejectionTaskStarterPage
} from "@app/deposit/contribution-rejections/pages/workflow/contribution-rejection-task-starter.page";
import {
    ContributionRejectionTaskDetailPage
} from "@app/deposit/contribution-rejections/pages/workflow/contribution-rejection-task-detail.page";
import {
    ContributionChannelProcessorInboxPage
} from "@app/deposit/contribution-channel-processors/pages/inbox/contribution-channel-processor-inbox.page";
import {
    ContributionChannelProcessorAssignedTaskPage
} from "@app/deposit/contribution-channel-processors/pages/inbox/contribution-channel-processor-assigned-task.page";
import {
    ContributionChannelProcessorPooledTaskPage
} from "@app/deposit/contribution-channel-processors/pages/inbox/contribution-channel-processor-pooled-task.page";
import {
    ContributionChannelProcessorArchivedRecordPage
} from "@app/deposit/contribution-channel-processors/pages/inbox/contribution-channel-processor-archived-record.page";
import {
    ContributionChannelProcessorWorkflowPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor-workflow.page";
import {
    ContributionChannelProcessorTaskStarterPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor-task-starter.page";
import {
    ContributionChannelProcessorTaskDetailPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor-task-detail.page";
import {
    ContributionChannelProcessorReportPage
} from "@app/deposit/contribution-channel-processors/pages/inbox/contribution-channel-processor-report.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'contributions',
            data: {breadcrumb: 'Contribution List'},
            component: ContributionListPage
        },
        {
            path: 'contribution-channels',
            data: {breadcrumb: 'Contribution Channel List'},
            component: ContributionChannelListPage
        },
        {
            path: 'contribution-channel-processors/inbox',
            data: {breadcrumb: 'Channel Processor'},
            component: ContributionChannelProcessorInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: ContributionChannelProcessorAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: ContributionChannelProcessorPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: ContributionChannelProcessorArchivedRecordPage,
                },
                {
                    path: 'report',
                    data: {breadcrumb: 'Reports'},
                    component: ContributionChannelProcessorReportPage,
                },
            ]
        },
        {
            path: 'contribution-channel-processors/workflow',
            data: {breadcrumb: 'Channel Processor'},
            component: ContributionChannelProcessorWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: ContributionChannelProcessorTaskStarterPage,

                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: ContributionChannelProcessorTaskDetailPage,
                },
            ]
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
                    data: {breadcrumb: 'My Tasks'},
                    component: ContributionVerificationAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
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
        {
            path: 'contribution-rejections/inbox',
            data: {breadcrumb: 'Contribution Rejections'},
            component: ContributionRejectionInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: ContributionRejectionAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: ContributionRejectionPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: ContributionRejectionArchivedRecordPage,
                },
            ]
        },
        {
            path: 'contribution-rejections/workflow',
            data: {breadcrumb: 'Contribution Rejections'},
            component: ContributionRejectionWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: ContributionRejectionTaskStarterPage,

                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: ContributionRejectionTaskDetailPage,
                },
            ]
        },

    ])],
    exports: [RouterModule]
})
export class DepositRoutingModule {
}
