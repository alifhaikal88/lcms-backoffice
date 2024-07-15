import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/dividend/dividend.state';
import {DividendService} from "@app/services/dividend.service";
import {DividendRoutingModule} from "@app/dividend/dividend.route";
import {RegistryModule} from "@app/registry/registry.module";
import {DividendCalculationEffects} from "@app/dividend/dividend-calculations/store/dividend-calculation.effect";
import {
    DividendCalculationEditorDialog
} from "@app/dividend/dividend-calculations/components/dividend-calculation-editor.dialog";
import {DividendCalculationSidebar} from "@app/dividend/dividend-calculations/components/dividend-calculation.sidebar";
import {
    DividendCalculationInboxPage
} from "@app/dividend/dividend-calculations/pages/inbox/dividend-calculation-inbox.page";
import {
    DividendCalculationWorkflowPage
} from "@app/dividend/dividend-calculations/pages/workflow/dividend-calculation-workflow.page";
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
    DividendCalculationTaskStarterPage
} from "@app/dividend/dividend-calculations/pages/workflow/dividend-calculation-task-starter.page";
import {DividendCalculationPage} from "@app/dividend/dividend-calculations/pages/workflow/dividend-calculation.page";
import {
    DividendCalculationTaskPage
} from "@app/dividend/dividend-calculations/pages/workflow/dividend-calculation-task.page";
import {
    DividendCalculationTaskDetailPage
} from "@app/dividend/dividend-calculations/pages/workflow/dividend-calculation-task-detail.page";
import {
    DividendCalculationDraftPage
} from "@app/dividend/dividend-calculations/pages/workflow/dividend-calculation-draft.page";
import {
    DividendCalculationCheckPage
} from "@app/dividend/dividend-calculations/pages/workflow/dividend-calculation-check.page";
import {
    DividendCalculationRecordDetailPage
} from "@app/dividend/dividend-calculations/pages/archive/dividend-calculation-record-detail.page";
import {
    DividendCalculationOptionEditorDialog
} from "@app/dividend/dividend-calculations/components/dividend-calculation-option-editor.dialog";
import {
    ContributorAccountCandidateEffects
} from "@app/dividend/contributor-account-candidates/store/contributor-account-candidate.effect";
import {
    ContributorAccountCandidateListPage
} from "@app/dividend/contributor-account-candidates/pages/contributor-account-candidate-list.page";
import {DividendListPage} from "@app/dividend/dividends/pages/dividend-list.page";
import {DividendDetailPage} from "@app/dividend/dividends/pages/dividend-detail.page";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        RegistryModule,
        DividendRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            ContributorAccountCandidateEffects,
            DividendCalculationEffects,
        ]),
    ],
    declarations: [
        // contributor account candidate
        ContributorAccountCandidateListPage,
        // dividend calculation
        DividendCalculationOptionEditorDialog,
        DividendCalculationEditorDialog,
        DividendCalculationSidebar,
        DividendCalculationInboxPage,
        DividendCalculationWorkflowPage,
        DividendCalculationAssignedTaskPage,
        DividendCalculationPooledTaskPage,
        DividendCalculationArchivedRecordPage,
        DividendCalculationTaskStarterPage,
        DividendCalculationPage,
        DividendCalculationTaskPage,
        DividendCalculationTaskDetailPage,
        DividendCalculationDraftPage,
        DividendCalculationCheckPage,
        DividendCalculationRecordDetailPage,
        // dividend
        DividendListPage,
        DividendDetailPage,
    ],
    exports: [
        DividendCalculationInboxPage
    ],
    providers: [
        DividendService
    ]
})
export class DividendModule {
    constructor() {
    }
}
