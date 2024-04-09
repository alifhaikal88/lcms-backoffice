import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/accounting/accounting.state';
import {AccountingService} from "@app/services/accounting.service";
import {AccountingRoutingModule} from "@app/accounting/accounting.route";
import {
    ContributorJournalRecordDetailPage
} from "@app/accounting/contributor-journals/pages/archive/contributor-journal-record-detail.page";
import {
    ContributorJournalCategorySelect
} from "@app/accounting/contributor-journals/components/contributor-journal-category.select";
import {
    ContributorJournalEditorDialog
} from "@app/accounting/contributor-journals/components/contributor-journal-editor.dialog";
import {
    ContributorJournalEntryEditorDialog
} from "@app/accounting/contributor-journals/components/contributor-journal-entry-editor.dialog";
import {ContributorJournalSidebar} from "@app/accounting/contributor-journals/components/contributor-journal.sidebar";
import {
    ContributorJournalInboxPage
} from "@app/accounting/contributor-journals/pages/inbox/contributor-journal-inbox.page";
import {
    ContributorJournalWorkflowPage
} from "@app/accounting/contributor-journals/pages/workflow/contributor-journal-workflow.page";
import {
    ContributorJournalAssignedTaskPage
} from "@app/accounting/contributor-journals/pages/inbox/contributor-journal-assigned-task.page";
import {
    ContributorJournalPooledTaskPage
} from "@app/accounting/contributor-journals/pages/inbox/contributor-journal-pooled-task.page";
import {
    ContributorJournalArchivedRecordPage
} from "@app/accounting/contributor-journals/pages/inbox/contributor-journal-archived-record.page";
import {
    ContributorJournalTaskStarterPage
} from "@app/accounting/contributor-journals/pages/workflow/contributor-journal-task-starter.page";
import {ContributorJournalPage} from "@app/accounting/contributor-journals/pages/workflow/contributor-journal.page";
import {
    ContributorJournalTaskPage
} from "@app/accounting/contributor-journals/pages/workflow/contributor-journal-task.page";
import {
    ContributorJournalTaskDetailPage
} from "@app/accounting/contributor-journals/pages/workflow/contributor-journal-task-detail.page";
import {
    ContributorJournalDraftPage
} from "@app/accounting/contributor-journals/pages/workflow/contributor-journal-draft.page";
import {ContributorJournalEffects} from "@app/accounting/contributor-journals/store/contributor-journal.effect";
import {MonthlyClosingEditorDialog} from "@app/accounting/monthly-closings/components/monthly-closing-editor.dialog";
import {MonthlyClosingSidebar} from "@app/accounting/monthly-closings/components/monthly-closing.sidebar";
import {MonthlyClosingInboxPage} from "@app/accounting/monthly-closings/pages/inbox/monthly-closing-inbox.page";
import {
    MonthlyClosingWorkflowPage
} from "@app/accounting/monthly-closings/pages/workflow/monthly-closing-workflow.page";
import {
    MonthlyClosingAssignedTaskPage
} from "@app/accounting/monthly-closings/pages/inbox/monthly-closing-assigned-task.page";
import {
    MonthlyClosingPooledTaskPage
} from "@app/accounting/monthly-closings/pages/inbox/monthly-closing-pooled-task.page";
import {
    MonthlyClosingArchivedRecordPage
} from "@app/accounting/monthly-closings/pages/inbox/monthly-closing-archived-record.page";
import {
    MonthlyClosingTaskStarterPage
} from "@app/accounting/monthly-closings/pages/workflow/monthly-closing-task-starter.page";
import {MonthlyClosingPage} from "@app/accounting/monthly-closings/pages/workflow/monthly-closing.page";
import {MonthlyClosingTaskPage} from "@app/accounting/monthly-closings/pages/workflow/monthly-closing-task.page";
import {
    MonthlyClosingTaskDetailPage
} from "@app/accounting/monthly-closings/pages/workflow/monthly-closing-task-detail.page";
import {MonthlyClosingDraftPage} from "@app/accounting/monthly-closings/pages/workflow/monthly-closing-draft.page";
import {
    MonthlyClosingRecordDetailPage
} from "@app/accounting/monthly-closings/pages/archive/monthly-closing-record-detail.page";
import {MonthlyClosingEffects} from "@app/accounting/monthly-closings/store/monthly-closing.effect";
import {RegistryModule} from "@app/registry/registry.module";
import {YearlyClosingEditorDialog} from "@app/accounting/yearly-closings/components/yearly-closing-editor.dialog";
import {YearlyClosingSidebar} from "@app/accounting/yearly-closings/components/yearly-closing.sidebar";
import {YearlyClosingInboxPage} from "@app/accounting/yearly-closings/pages/inbox/yearly-closing-inbox.page";
import {YearlyClosingWorkflowPage} from "@app/accounting/yearly-closings/pages/workflow/yearly-closing-workflow.page";
import {
    YearlyClosingAssignedTaskPage
} from "@app/accounting/yearly-closings/pages/inbox/yearly-closing-assigned-task.page";
import {YearlyClosingPooledTaskPage} from "@app/accounting/yearly-closings/pages/inbox/yearly-closing-pooled-task.page";
import {
    YearlyClosingArchivedRecordPage
} from "@app/accounting/yearly-closings/pages/inbox/yearly-closing-archived-record.page";
import {
    YearlyClosingTaskStarterPage
} from "@app/accounting/yearly-closings/pages/workflow/yearly-closing-task-starter.page";
import {YearlyClosingPage} from "@app/accounting/yearly-closings/pages/workflow/yearly-closing.page";
import {YearlyClosingTaskPage} from "@app/accounting/yearly-closings/pages/workflow/yearly-closing-task.page";
import {
    YearlyClosingTaskDetailPage
} from "@app/accounting/yearly-closings/pages/workflow/yearly-closing-task-detail.page";
import {YearlyClosingDraftPage} from "@app/accounting/yearly-closings/pages/workflow/yearly-closing-draft.page";
import {
    YearlyClosingRecordDetailPage
} from "@app/accounting/yearly-closings/pages/archive/yearly-closing-record-detail.page";
import {YearlyClosingEffects} from "@app/accounting/yearly-closings/store/yearly-closing.effect";
import {ContributorAccountAllocationPipe} from "@app/shared/pipes/contributor-account-allocation.pipe";
import {
    ContributorAccountAllocationSelect
} from "@app/accounting/contributor-journals/components/contributor-account-allocation.select";
import {ContributorJournalCategoryPipe} from "@app/shared/pipes/contributor-journal-category.pipe";
import {
    ContributorJournalRegisterPage
} from "@app/accounting/contributor-journals/pages/workflow/contributor-journal-register.page";
import {
    ContributorJournalCheckPage
} from "@app/accounting/contributor-journals/pages/workflow/contributor-journal-check.page";
import {MonthlyClosingCheckPage} from "@app/accounting/monthly-closings/pages/workflow/monthly-closing-check.page";
import {YearlyClosingRegisterPage} from "@app/accounting/yearly-closings/pages/workflow/yearly-closing-register.page";
import {YearlyClosingCheckPage} from "@app/accounting/yearly-closings/pages/workflow/yearly-closing-check.page";
import {
    ContributorJournalTransactionEditorDialog
} from "@app/accounting/contributor-journals/components/contributor-journal-transaction-editor.dialog";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        RegistryModule,
        AccountingRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            ContributorJournalEffects,
            YearlyClosingEffects,
            MonthlyClosingEffects,
        ]),
    ],
    declarations: [
        // contributor journal
        ContributorAccountAllocationSelect,
        ContributorJournalCategorySelect,
        ContributorJournalEditorDialog,
        ContributorJournalEntryEditorDialog,
        ContributorJournalTransactionEditorDialog,
        ContributorJournalSidebar,
        ContributorJournalInboxPage,
        ContributorJournalWorkflowPage,
        ContributorJournalAssignedTaskPage,
        ContributorJournalPooledTaskPage,
        ContributorJournalArchivedRecordPage,
        ContributorJournalTaskStarterPage,
        ContributorJournalPage,
        ContributorJournalTaskPage,
        ContributorJournalTaskDetailPage,
        ContributorJournalDraftPage,
        ContributorJournalRegisterPage,
        ContributorJournalCheckPage,
        ContributorJournalRecordDetailPage,
        // yearly closing
        YearlyClosingEditorDialog,
        YearlyClosingSidebar,
        YearlyClosingInboxPage,
        YearlyClosingWorkflowPage,
        YearlyClosingAssignedTaskPage,
        YearlyClosingPooledTaskPage,
        YearlyClosingArchivedRecordPage,
        YearlyClosingTaskStarterPage,
        YearlyClosingPage,
        YearlyClosingTaskPage,
        YearlyClosingTaskDetailPage,
        YearlyClosingDraftPage,
        YearlyClosingRegisterPage,
        YearlyClosingCheckPage,
        YearlyClosingRecordDetailPage,
        // monthly closing
        MonthlyClosingEditorDialog,
        MonthlyClosingSidebar,
        MonthlyClosingInboxPage,
        MonthlyClosingWorkflowPage,
        MonthlyClosingAssignedTaskPage,
        MonthlyClosingPooledTaskPage,
        MonthlyClosingArchivedRecordPage,
        MonthlyClosingTaskStarterPage,
        MonthlyClosingPage,
        MonthlyClosingTaskPage,
        MonthlyClosingTaskDetailPage,
        MonthlyClosingDraftPage,
        MonthlyClosingCheckPage,
        MonthlyClosingRecordDetailPage,

    ],
    exports: [],
    providers: [
        ContributorAccountAllocationPipe,
        ContributorJournalCategoryPipe,
        AccountingService
    ]
})
export class AccountingModule {
    constructor() {
    }
}
