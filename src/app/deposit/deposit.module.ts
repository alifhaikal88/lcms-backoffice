import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/deposit/deposit.state';
import {DepositService} from "@app/services/deposit.service";
import {ContributionEffects} from "@app/deposit/contributions/state/contribution.effect";
import {ContributionListPage} from "@app/deposit/contributions/pages/contribution-list.page";
import {ContributionEditorDialog} from "@app/deposit/contributions/components/contribution-editor.dialog";
import {DepositRoutingModule} from "@app/deposit/deposit.route";
import {ContributionChannelListPage} from "@app/deposit/contribution-channels/pages/contribution-channel-list.page";
import {
    ContributionChannelEditorDialog
} from "@app/deposit/contribution-channels/components/contribution-channel-editor.dialog";
import {ContributionChannelEffects} from "@app/deposit/contribution-channels/state/contribution-channel.effect";
import {
    ContributionChannelCategorySelect
} from "@app/deposit/contribution-channels/components/contribution-channel-category.select";
import {
    ContributionChannelProcessorDrafterDialog
} from "@app/deposit/contribution-channel-processors/components/contribution-channel-processor-drafter.dialog";
import {
    ContributionChannelProcessorListPage
} from "@app/deposit/contribution-channel-processors/pages/contribution-channel-processor-list.page";
import {
    ContributionChannelProcessorDetailPage
} from "@app/deposit/contribution-channel-processors/pages/contribution-channel-processor-detail.page";
import {
    ContributionChannelProcessorEffects
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.effect";
import {
    ContributionChannelAutocomplete
} from "@app/deposit/contribution-channels/components/contribution-channel.autocomplete";
import {
    ContributionVerificationEffects
} from "@app/deposit/contribution-verifications/store/contributor-verification.effect";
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
        ]),
    ],
    declarations: [
        // contribution
        ContributionListPage,
        ContributionEditorDialog,
        // contribution channel
        ContributionChannelCategorySelect,
        ContributionChannelAutocomplete,
        ContributionChannelListPage,
        ContributionChannelEditorDialog,
        // contribution channel processor
        ContributionChannelProcessorDrafterDialog,
        ContributionChannelProcessorListPage,
        ContributionChannelProcessorDetailPage,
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
    ],
    exports: [],
    providers: [
        DepositService
    ]
})
export class DepositModule {
    constructor() {
    }
}
