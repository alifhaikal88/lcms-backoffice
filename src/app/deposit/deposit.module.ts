import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/deposit/deposit.state';
import {DepositService} from "@app/services/deposit.service";
import {ContributionEffects} from "@app/deposit/contributions/store/contribution.effect";
import {ContributionListPage} from "@app/deposit/contributions/pages/contribution-list.page";
import {ContributionEditorDialog} from "@app/deposit/contributions/components/contribution-editor.dialog";
import {DepositRoutingModule} from "@app/deposit/deposit.route";
import {ContributionChannelListPage} from "@app/deposit/contribution-channels/pages/contribution-channel-list.page";
import {
    ContributionChannelEditorDialog
} from "@app/deposit/contribution-channels/components/contribution-channel-editor.dialog";
import {ContributionChannelEffects} from "@app/deposit/contribution-channels/store/contribution-channel.effect";
import {
    ContributionChannelCategorySelect
} from "@app/deposit/contribution-channels/components/contribution-channel-category.select";
import {
    ContributionChannelAutocomplete
} from "@app/deposit/contribution-channels/components/contribution-channel.autocomplete";
import {
    ContributionVerificationEffects
} from "@app/deposit/contribution-verifications/store/contribution-verification.effect";
import {
    ContributionVerificationEditorDialog
} from "@app/deposit/contribution-verifications/components/contribution-verification-editor.dialog";
import {
    ContributionVerificationSidebar
} from "@app/deposit/contribution-verifications/components/contribution-verification.sidebar";
import {
    ContributionVerificationInboxPage
} from "@app/deposit/contribution-verifications/pages/inbox/contribution-verification-inbox.page";
import {
    ContributionVerificationWorkflowPage
} from "@app/deposit/contribution-verifications/pages/workflow/contribution-verification-workflow.page";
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
    ContributionVerificationPage
} from "@app/deposit/contribution-verifications/pages/workflow/contribution-verification.page";
import {
    ContributionVerificationTaskPage
} from "@app/deposit/contribution-verifications/pages/workflow/contribution-verification-task.page";
import {
    ContributionVerificationTaskDetailPage
} from "@app/deposit/contribution-verifications/pages/workflow/contribution-verification-task-detail.page";
import {
    ContributionVerificationDraftPage
} from "@app/deposit/contribution-verifications/pages/workflow/contribution-verification-draft.page";
import {
    ContributionVerificationRecordDetailPage
} from "@app/deposit/contribution-verifications/pages/archive/contributor-verification-record-detail.page";
import {ContributionChannelCategoryPipe} from "@app/shared/pipes/contribution-channel-category.pipe";
import {ContributionRejectionEffects} from "@app/deposit/contribution-rejections/store/contribution-rejection.effect";
import {
    ContributionRejectionWorkflowPage
} from "@app/deposit/contribution-rejections/pages/workflow/contribution-rejection-workflow.page";
import {
    ContributionRejectionEditorDialog
} from "@app/deposit/contribution-rejections/components/contribution-rejection-editor.dialog";
import {
    ContributionRejectionSidebar
} from "@app/deposit/contribution-rejections/components/contribution-rejection.sidebar";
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
    ContributionRejectionTaskStarterPage
} from "@app/deposit/contribution-rejections/pages/workflow/contribution-rejection-task-starter.page";
import {
    ContributionRejectionPage
} from "@app/deposit/contribution-rejections/pages/workflow/contribution-rejection.page";
import {
    ContributionRejectionTaskPage
} from "@app/deposit/contribution-rejections/pages/workflow/contribution-rejection-task.page";
import {
    ContributionRejectionTaskDetailPage
} from "@app/deposit/contribution-rejections/pages/workflow/contribution-rejection-task-detail.page";
import {
    ContributionRejectionDraftPage
} from "@app/deposit/contribution-rejections/pages/workflow/contribution-rejection-draft.page";
import {
    ContributionRejectionRecordDetailPage
} from "@app/deposit/contribution-rejections/pages/archive/contributor-rejection-record-detail.page";
import {
    ContributionChannelProcessorEditorDialog
} from "@app/deposit/contribution-channel-processors/components/contribution-channel-processor-editor.dialog";
import {
    ContributionChannelProcessorSidebar
} from "@app/deposit/contribution-channel-processors/components/contribution-channel-processor.sidebar";
import {
    ContributionChannelProcessorInboxPage
} from "@app/deposit/contribution-channel-processors/pages/inbox/contribution-channel-processor-inbox.page";
import {
    ContributionChannelProcessorWorkflowPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor-workflow.page";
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
    ContributionChannelProcessorTaskStarterPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor-task-starter.page";
import {
    ContributionChannelProcessorPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor.page";
import {
    ContributionChannelProcessorTaskPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor-task.page";
import {
    ContributionChannelProcessorTaskDetailPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor-task-detail.page";
import {
    ContributionChannelProcessorDraftPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor-draft.page";
import {
    ContributionChannelProcessorRecordDetailPage
} from "@app/deposit/contribution-channel-processors/pages/archive/contribution-channel-processor-record-detail.page";
import {
    ContributionChannelProcessorEffects
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.effect";
import {
    ContributionChannelProcessorRegisterPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor-register.page";
import {
    ContributionChannelProcessorCheckPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor-check.page";
import {ContributionChannelDetailPage} from "@app/deposit/contribution-channels/pages/contribution-channel-detail.page";
import {
    ContributionChannelProcessorReportPage
} from "@app/deposit/contribution-channel-processors/pages/inbox/contribution-channel-processor-report.page";
import {ContributionChannelDropdown} from "@app/deposit/contribution-channels/components/contribution-channel.dropdown";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        DepositRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            ContributionEffects,
            ContributionChannelEffects,
            ContributionChannelProcessorEffects,
            ContributionVerificationEffects,
            ContributionRejectionEffects,
        ]),
    ],
    declarations: [
        // contribution
        ContributionListPage,
        ContributionEditorDialog,
        // contribution channel
        ContributionChannelCategorySelect,
        ContributionChannelAutocomplete,
        ContributionChannelDropdown,
        ContributionChannelListPage,
        ContributionChannelEditorDialog,
        ContributionChannelDetailPage,
        // contribution verification
        ContributionChannelProcessorEditorDialog,
        ContributionChannelProcessorSidebar,
        ContributionChannelProcessorInboxPage,
        ContributionChannelProcessorWorkflowPage,
        ContributionChannelProcessorAssignedTaskPage,
        ContributionChannelProcessorPooledTaskPage,
        ContributionChannelProcessorArchivedRecordPage,
        ContributionChannelProcessorReportPage,
        ContributionChannelProcessorTaskStarterPage,
        ContributionChannelProcessorPage,
        ContributionChannelProcessorTaskPage,
        ContributionChannelProcessorTaskDetailPage,
        ContributionChannelProcessorDraftPage,
        ContributionChannelProcessorRegisterPage,
        ContributionChannelProcessorCheckPage,
        ContributionChannelProcessorRecordDetailPage,
        // contribution verification
        ContributionVerificationEditorDialog,
        ContributionVerificationSidebar,
        ContributionVerificationInboxPage,
        ContributionVerificationWorkflowPage,
        ContributionVerificationAssignedTaskPage,
        ContributionVerificationPooledTaskPage,
        ContributionVerificationArchivedRecordPage,
        ContributionVerificationTaskStarterPage,
        ContributionVerificationPage,
        ContributionVerificationTaskPage,
        ContributionVerificationTaskDetailPage,
        ContributionVerificationDraftPage,
        ContributionVerificationRecordDetailPage,
        // contribution rejection
        ContributionRejectionEditorDialog,
        ContributionRejectionSidebar,
        ContributionRejectionInboxPage,
        ContributionRejectionWorkflowPage,
        ContributionRejectionAssignedTaskPage,
        ContributionRejectionPooledTaskPage,
        ContributionRejectionArchivedRecordPage,
        ContributionRejectionTaskStarterPage,
        ContributionRejectionPage,
        ContributionRejectionTaskPage,
        ContributionRejectionTaskDetailPage,
        ContributionRejectionDraftPage,
        ContributionRejectionRecordDetailPage,
    ],
    exports: [],
    providers: [
        ContributionChannelCategoryPipe,
        DepositService
    ]
})
export class DepositModule {
    constructor() {
    }
}
