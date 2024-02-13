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
import {ContributorJournalStarterPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-starter.page";
import {ContributorJournalEditorDialog} from "@app/registry/contributor-journals/components/contributor-journal-editor.dialog";
import {ContributorJournalTaskDetailPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-task-detail.page";
import {ContributorJournalRecordDetailPage} from "@app/registry/contributor-journals/pages/contributor-journal-record-detail.page";
import {ContributorJournalTaskPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-task.page";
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
import {ContributorJournalCategorySelect} from "@app/registry/contributor-journals/components/contributor-journal-category.select";
import {ContributorRevisionEffects} from "@app/registry/contributor-revisions/store/contributor-revision.effect";
import {ContributorRevisionTaskNewPage} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-task-new.page";
import {ContributorRevisionAssignedTaskPage} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-assigned-task.page";
import {ContributorRevisionRecordDetailPage} from "@app/registry/contributor-revisions/pages/contributor-revision-record-detail.page";
import {ContributorRevisionArchivedRecordPage} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-archived-record.page";
import {ContributorRevisionSidebar} from "@app/registry/contributor-revisions/components/contributor-revision.sidebar";
import {ContributorRevisionDraftPage} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-draft.page";
import {ContributorRevisionTaskDetailPage} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-task-detail.page";
import {ContributorRevisionNewPage} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-new.page";
import {ContributorRevisionWorkflowPage} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-workflow.page";
import {ContributorRevisionPage} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision.page";
import {ContributorRevisionEditorDialog} from "@app/registry/contributor-revisions/components/contributor-revision-editor.dialog";
import {ContributorRevisionInboxPage} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-inbox.page";
import {ContributorRevisionPooledTaskPage} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-pooled-task.page";
import {SectionCodeEffects} from "@app/registry/section-codes/state/section-code.effect";
import {UnitCodeEffects} from "@app/registry/unit-codes/state/unit-code.effect";
import {PositionCodeEffects} from "@app/registry/position-codes/state/position-code.effect";
import {SectionCodeAutocomplete} from "@app/registry/section-codes/components/section-code.autocomplete";
import {SectionCodeEditorDialog} from "@app/registry/section-codes/components/section-code-editor.dialog";
import {SectionCodeListPage} from "@app/registry/section-codes/pages/section-code-list.page";
import {UnitCodeAutocomplete} from "@app/registry/unit-codes/components/unit-code.autocomplete";
import {PositionCodeListPage} from "@app/registry/position-codes/pages/position-code-list.page";
import {UnitCodeListPage} from "@app/registry/unit-codes/pages/unit-code-list.page";
import {PositionCodeAutocomplete} from "@app/registry/position-codes/components/position-code.autocomplete";
import {UnitCodeEditorDialog} from "@app/registry/unit-codes/components/unit-code-editor.dialog";
import {PositionCodeEditorDialog} from "@app/registry/position-codes/components/position-code-editor.dialog";
import {ContributionRevisionSidebar} from "@app/registry/contribution-revisions/components/contribution-revision.sidebar";
import {ContributionRevisionAssignedTaskPage} from "@app/registry/contribution-revisions/pages/inbox/contribution-revision-assigned-task.page";
import {ContributionRevisionTaskDetailPage} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-task-detail.page";
import {ContributionRevisionInboxPage} from "@app/registry/contribution-revisions/pages/inbox/contribution-revision-inbox.page";
import {ContributionRevisionArchivedRecordPage} from "@app/registry/contribution-revisions/pages/inbox/contribution-revision-archived-record.page";
import {ContributionRevisionNewPage} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-new.page";
import {ContributionRevisionDraftPage} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-draft.page";
import {ContributionRevisionEditorDialog} from "@app/registry/contribution-revisions/components/contribution-revision-editor.dialog";
import {ContributionRevisionPooledTaskPage} from "@app/registry/contribution-revisions/pages/inbox/contribution-revision-pooled-task.page";
import {ContributionRevisionRecordDetailPage} from "@app/registry/contribution-revisions/pages/contribution-revision-record-detail.page";
import {ContributionRevisionWorkflowPage} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-workflow.page";
import {ContributionRevisionTaskNewPage} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-task-new.page";
import {ContributionRevisionCategorySelect} from "@app/registry/contribution-revisions/components/contribution-revision-category.select";
import {ContributionRevisionPage} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision.page";
import {
    ContributorJournalDrafterDialog
} from "@app/registry/contributor-journals/components/contributor-journal-drafter.dialog";
import {ContributorJournalWorkflowPage} from "@app/registry/contributor-journals/pages/inbox/contributor-journal-workflow.page";
import {ContributorJournalCategoryPipe} from "@app/shared/pipes/contributor-journal-category.pipe";
import {ContributorLookup} from "@app/registry/contributors/components/contributor.lookup";
import {ContributorRevisionTypeSelect} from "@app/registry/contributor-revisions/components/contributor-revision-type.select";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        RegistryRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            SectionCodeEffects,
            UnitCodeEffects,
            PositionCodeEffects,
            ContributionCodeEffects,
            ContributorEffects,
            ContributorJournalEffects,
            ContributorRevisionEffects,
        ]),
    ],
    declarations: [
        SectionCodeAutocomplete,
        SectionCodeListPage,
        SectionCodeEditorDialog,
        UnitCodeAutocomplete,
        UnitCodeListPage,
        UnitCodeEditorDialog,
        PositionCodeAutocomplete,
        PositionCodeListPage,
        PositionCodeEditorDialog,
        //contributor code
        ContributionCodeAutocomplete,
        ContributionCodeListPage,
        ContributionCodeLookup,
        ContributionCodeEditorDialog,
        //contributor
        ContributorLookup,
        ContributorListPage,
        ContributorDetailPage,
        //contributor journal
        ContributorJournalCategorySelect,
        ContributorJournalSidebar,
        ContributorJournalInboxPage,
        ContributorJournalWorkflowPage,
        ContributorJournalDrafterDialog,
        ContributorJournalPage,
        ContributorJournalAssignedTaskPage,
        ContributorJournalPooledTaskPage,
        ContributorJournalArchivedRecordPage,
        ContributorJournalStarterPage,
        ContributorJournalDraftPage,
        ContributorJournalTaskDetailPage,
        ContributorJournalTaskPage,
        ContributorJournalRecordDetailPage,
        ContributorJournalEditorDialog,
        ContributorJournalEntryEditorDialog,
        //contributor revision
        ContributorRevisionTypeSelec
        ,
        ContributorRevisionTypeSelect,
        ContributorRevisionInboxPage,
        ContributorRevisionSidebar,
        ContributorRevisionPage,
        ContributorRevisionNewPage,
        ContributorRevisionAssignedTaskPage,
        ContributorRevisionPooledTaskPage,
        ContributorRevisionArchivedRecordPage,
        ContributorRevisionTaskNewPage,
        ContributorRevisionDraftPage,
        ContributorRevisionTaskDetailPage,
        ContributorRevisionWorkflowPage,
        ContributorRevisionRecordDetailPage,
        ContributorRevisionEditorDialog,
        //contribution revision
        ContributionRevisionCategorySelect,
        ContributionRevisionInboxPage,
        ContributionRevisionSidebar,
        ContributionRevisionPage,
        ContributionRevisionNewPage,
        ContributionRevisionAssignedTaskPage,
        ContributionRevisionPooledTaskPage,
        ContributionRevisionArchivedRecordPage,
        ContributionRevisionTaskNewPage,
        ContributionRevisionDraftPage,
        ContributionRevisionTaskDetailPage,
        ContributionRevisionWorkflowPage,
        ContributionRevisionRecordDetailPage,
        ContributionRevisionEditorDialog,
    ],
    exports: [],
    providers: [
        ContributorJournalCategoryPipe,
        RegistryService
    ]
})
export class RegistryModule {
    constructor() {
    }
}
