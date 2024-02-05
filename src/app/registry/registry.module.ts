import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/registry/registry.state';
import {ContributorEffects} from '@app/registry/contributors/state/contributor.effect';
import {ContributorListPage} from '@app/registry/contributors/pages/contributor-list.page';
import {ContributorDetailPage} from '@app/registry/contributors/pages/contributor-detail.page';
import {RegistryService} from "@app/services/registry.service";
import {ContributorJournalPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal.page";
import {ContributorJournalEntryEditorDialog} from "@app/registry/contributor-journals/components/contributor-journal-entry-editor.dialog";
import {ContributorJournalDraftPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-draft.page";
import {ContributorJournalPooledTaskPage} from "@app/registry/contributor-journals/pages/inbox/contributor-journal-pooled-task.page";
import {ContributorJournalAssignedTaskPage} from "@app/registry/contributor-journals/pages/inbox/contributor-journal-assigned-task.page";
import {ContributorJournalTaskNewPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-task-new.page";
import {ContributorJournalEditorDialog} from "@app/registry/contributor-journals/components/contributor-journal-editor.dialog";
import {ContributorJournalTaskDetailPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-task-detail.page";
import {ContributorJournalRecordDetailPage} from "@app/registry/contributor-journals/pages/contributor-journal-record-detail.page";
import {ContributorJournalNewPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-new.page";
import {ContributorJournalWorkflowPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-workflow.page";
import {RegistryRoutingModule} from "@app/registry/registry.route";
import {ContributorJournalSidebar} from "@app/registry/contributor-journals/components/contributor-journal.sidebar";
import {ContributorJournalEffects} from "@app/registry/contributor-journals/store/contributor-journal.effect";
import {ContributorJournalArchivedRecordPage} from "@app/registry/contributor-journals/pages/inbox/contributor-journal-archived-record.page";
import {ContributorJournalInboxPage} from "@app/registry/contributor-journals/pages/inbox/contributor-journal-inbox.page";
import {ContributionCodeEffects} from "@app/registry/contribution-codes/state/contribution-code.effect";
import {ContributionCodeAutocomplete} from "@app/registry/contribution-codes/components/contribution-code.autocomplete";
import {ContributionCodeListPage} from "@app/registry/contribution-codes/pages/contribution-code-list.page";
import {ContributionCodeLookup} from "@app/registry/contribution-codes/components/contribution-code.lookup";
import {ContributionCodeEditorDialog} from "@app/registry/contribution-codes/components/contribution-code-editor.dialog";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        RegistryRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            ContributionCodeEffects,
            ContributorEffects,
            ContributorJournalEffects,
        ]),
    ],
    declarations: [
        ContributionCodeAutocomplete,
        ContributionCodeListPage,
        ContributionCodeLookup,
        ContributionCodeEditorDialog,
        ContributorListPage,
        ContributorDetailPage,
        ContributorJournalInboxPage,
        ContributorJournalSidebar,
        ContributorJournalPage,
        ContributorJournalNewPage,
        ContributorJournalAssignedTaskPage,
        ContributorJournalPooledTaskPage,
        ContributorJournalArchivedRecordPage,
        ContributorJournalTaskNewPage,
        ContributorJournalDraftPage,
        ContributorJournalTaskDetailPage,
        ContributorJournalWorkflowPage,
        ContributorJournalRecordDetailPage,
        ContributorJournalEditorDialog,
        ContributorJournalEntryEditorDialog,
    ],
    exports: [],
    providers: [
        RegistryService
    ]
})
export class RegistryModule {
    constructor() {
    }
}
