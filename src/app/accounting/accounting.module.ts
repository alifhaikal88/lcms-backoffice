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
import {
    GazetteDeclarationTransactionEditorDialog
} from "@app/accounting/gazette-declarations/components/gazette-declaration-transaction-editor.dialog";
import {
    GazetteDeclarationEditorDialog
} from "@app/accounting/gazette-declarations/components/gazette-declaration-editor.dialog";
import {GazetteDeclarationSidebar} from "@app/accounting/gazette-declarations/components/gazette-declaration.sidebar";
import {
    GazetteDeclarationInboxPage
} from "@app/accounting/gazette-declarations/pages/inbox/gazette-declaration-inbox.page";
import {
    GazetteDeclarationWorkflowPage
} from "@app/accounting/gazette-declarations/pages/workflow/gazette-declaration-workflow.page";
import {
    GazetteDeclarationAssignedTaskPage
} from "@app/accounting/gazette-declarations/pages/inbox/gazette-declaration-assigned-task.page";
import {
    GazetteDeclarationPooledTaskPage
} from "@app/accounting/gazette-declarations/pages/inbox/gazette-declaration-pooled-task.page";
import {
    GazetteDeclarationArchivedRecordPage
} from "@app/accounting/gazette-declarations/pages/inbox/gazette-declaration-archived-record.page";
import {
    GazetteDeclarationTaskStarterPage
} from "@app/accounting/gazette-declarations/pages/workflow/gazette-declaration-task-starter.page";
import {GazetteDeclarationPage} from "@app/accounting/gazette-declarations/pages/workflow/gazette-declaration.page";
import {
    GazetteDeclarationTaskPage
} from "@app/accounting/gazette-declarations/pages/workflow/gazette-declaration-task.page";
import {
    GazetteDeclarationTaskDetailPage
} from "@app/accounting/gazette-declarations/pages/workflow/gazette-declaration-task-detail.page";
import {
    GazetteDeclarationDraftPage
} from "@app/accounting/gazette-declarations/pages/workflow/gazette-declaration-draft.page";
import {
    GazetteDeclarationRecordDetailPage
} from "@app/accounting/gazette-declarations/pages/archive/gazette-declaration-record-detail.page";
import {
    GazetteDeclarationReportPage
} from "@app/accounting/gazette-declarations/pages/inbox/gazette-declaration-report.page";
import {GazetteDeclarationEffects} from "@app/accounting/gazette-declarations/store/gazette-declaration.effect";
import {PaymentService} from "@app/services/payment.service";
import {RegistryService} from "@app/services/registry.service";
import {
    ContributorAccountRolloverEffects
} from "@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.effect";
import {
    ContributorAccountRolloverAssignedTaskPage
} from "@app/accounting/contributor-account-rollovers/pages/inbox/contributor-account-rollover-assigned-task.page";
import {
    ContributorAccountRolloverCategorySelect
} from "@app/accounting/contributor-account-rollovers/components/contributor-account-rollover-category.select";
import {
    ContributorAccountRolloverEditorDialog
} from "@app/accounting/contributor-account-rollovers/components/contributor-account-rollover-editor.dialog";
import {
    ContributorAccountRolloverTransactionEditorDialog
} from "@app/accounting/contributor-account-rollovers/components/contributor-account-rollover-transaction-editor.dialog";
import {
    ContributorAccountRolloverSidebar
} from "@app/accounting/contributor-account-rollovers/components/contributor-account-rollover.sidebar";
import {
    ContributorAccountRolloverInboxPage
} from "@app/accounting/contributor-account-rollovers/pages/inbox/contributor-account-rollover-inbox.page";
import {
    ContributorAccountRolloverWorkflowPage
} from "@app/accounting/contributor-account-rollovers/pages/workflow/contributor-account-rollover-workflow.page";
import {
    ContributorAccountRolloverPooledTaskPage
} from "@app/accounting/contributor-account-rollovers/pages/inbox/contributor-account-rollover-pooled-task.page";
import {
    ContributorAccountRolloverArchivedRecordPage
} from "@app/accounting/contributor-account-rollovers/pages/inbox/contributor-account-rollover-archived-record.page";
import {
    ContributorAccountRolloverTaskStarterPage
} from "@app/accounting/contributor-account-rollovers/pages/workflow/contributor-account-rollover-task-starter.page";
import {
    ContributorAccountRolloverPage
} from "@app/accounting/contributor-account-rollovers/pages/workflow/contributor-account-rollover.page";
import {
    ContributorAccountRolloverTaskPage
} from "@app/accounting/contributor-account-rollovers/pages/workflow/contributor-account-rollover-task.page";
import {
    ContributorAccountRolloverTaskDetailPage
} from "@app/accounting/contributor-account-rollovers/pages/workflow/contributor-account-rollover-task-detail.page";
import {
    ContributorAccountRolloverDraftPage
} from "@app/accounting/contributor-account-rollovers/pages/workflow/contributor-account-rollover-draft.page";
import {
    ContributorAccountRolloverRegisterPage
} from "@app/accounting/contributor-account-rollovers/pages/workflow/contributor-account-rollover-register.page";
import {
    ContributorAccountRolloverCheckPage
} from "@app/accounting/contributor-account-rollovers/pages/workflow/contributor-account-rollover-check.page";
import {
    ContributorAccountRolloverRecordDetailPage
} from "@app/accounting/contributor-account-rollovers/pages/archive/contributor-account-rollover-record-detail.page";
import {ContributorAccountRolloverCategoryPipe} from "@app/shared/pipes/contributor-account-rollover-category.pipe";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        RegistryModule,
        AccountingRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            ContributorJournalEffects,
            ContributorAccountRolloverEffects,
            YearlyClosingEffects,
            MonthlyClosingEffects,
            GazetteDeclarationEffects,
        ]),
    ],
    declarations: [
        // contributor accountRollover
        ContributorAccountRolloverCategorySelect,
        ContributorAccountRolloverEditorDialog,
        ContributorAccountRolloverTransactionEditorDialog,
        ContributorAccountRolloverSidebar,
        ContributorAccountRolloverInboxPage,
        ContributorAccountRolloverWorkflowPage,
        ContributorAccountRolloverAssignedTaskPage,
        ContributorAccountRolloverPooledTaskPage,
        ContributorAccountRolloverArchivedRecordPage,
        ContributorAccountRolloverTaskStarterPage,
        ContributorAccountRolloverPage,
        ContributorAccountRolloverTaskPage,
        ContributorAccountRolloverTaskDetailPage,
        ContributorAccountRolloverDraftPage,
        ContributorAccountRolloverRegisterPage,
        ContributorAccountRolloverCheckPage,
        ContributorAccountRolloverRecordDetailPage,
        // contributor journal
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
        // gazette declaration
        GazetteDeclarationTransactionEditorDialog,
        GazetteDeclarationEditorDialog,
        GazetteDeclarationSidebar,
        GazetteDeclarationInboxPage,
        GazetteDeclarationWorkflowPage,
        GazetteDeclarationAssignedTaskPage,
        GazetteDeclarationPooledTaskPage,
        GazetteDeclarationArchivedRecordPage,
        GazetteDeclarationTaskStarterPage,
        GazetteDeclarationPage,
        GazetteDeclarationTaskPage,
        GazetteDeclarationTaskDetailPage,
        GazetteDeclarationDraftPage,
        GazetteDeclarationRecordDetailPage,
        GazetteDeclarationReportPage,

    ],
    exports: [],
    providers: [
        ContributorJournalCategoryPipe,
        ContributorAccountRolloverCategoryPipe,
        AccountingService,
        PaymentService,
        RegistryService,
    ]
})
export class AccountingModule {
    constructor() {
    }
}
