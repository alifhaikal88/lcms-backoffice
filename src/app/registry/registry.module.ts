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
import {ContributorJournalRecordListPage} from "@app/registry/contributor-journals/pages/contributor-journal-record-list.page";
import {ContributorJournalDraftPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-draft.page";
import {ContributorJournalOpenPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-open.page";
import {ContributorJournalPooledTaskPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-pooled-task.page";
import {ContributorJournalAssignedTaskPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-assigned-task.page";
import {ContributorJournalTaskNewPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-task-new.page";
import {ContributorJournalEditorDialog} from "@app/registry/contributor-journals/components/contributor-journal-editor.dialog";
import {ContributorJournalExecutePage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-execute.page";
import {ContributorJournalTaskDetailPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-task-detail.page";
import {ContributorJournalRecordDetailPage} from "@app/registry/contributor-journals/pages/contributor-journal-record-detail.page";
import {ContributorJournalNewPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-new.page";
import {ContributorJournalWorkflowPage} from "@app/registry/contributor-journals/pages/workflow/contributor-journal-workflow.page";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            ContributorEffects,
        ]),
    ],
    declarations: [
        ContributorListPage,
        ContributorDetailPage,
        ContributorJournalPage,
        ContributorJournalNewPage,
        ContributorJournalTaskNewPage,
        ContributorJournalAssignedTaskPage,
        ContributorJournalPooledTaskPage,
        ContributorJournalDraftPage,
        ContributorJournalOpenPage,
        ContributorJournalExecutePage,
        ContributorJournalTaskDetailPage,
        ContributorJournalWorkflowPage,
        ContributorJournalRecordListPage,
        ContributorJournalRecordDetailPage,
        ContributorJournalEditorDialog,
        ContributorJournalEntryEditorDialog,
    ],
    entryComponents: [
        ContributorJournalNewPage,
        ContributorJournalDraftPage,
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
