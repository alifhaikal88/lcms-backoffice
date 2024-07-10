import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/accounting/accounting.state';
import {AccountingService} from "@app/services/accounting.service";
import {AccountingRoutingModule} from "@app/accounting/accounting.route";
import {
    ContributorAccountJournalRecordDetailPage
} from "@app/accounting/contributor-account-journals/pages/archive/contributor-account-journal-record-detail.page";
import {
    ContributorAccountJournalCategorySelect
} from "@app/accounting/contributor-account-journals/components/contributor-account-journal-category.select";
import {
    ContributorAccountJournalEditorDialog
} from "@app/accounting/contributor-account-journals/components/contributor-account-journal-editor.dialog";
import {
    ContributorAccountJournalEntryEditorDialog
} from "@app/accounting/contributor-account-journals/components/contributor-account-journal-entry-editor.dialog";
import {
    ContributorAccountJournalSidebar
} from "@app/accounting/contributor-account-journals/components/contributor-account-journal.sidebar";
import {
    ContributorAccountJournalInboxPage
} from "@app/accounting/contributor-account-journals/pages/inbox/contributor-account-journal-inbox.page";
import {
    ContributorAccountJournalWorkflowPage
} from "@app/accounting/contributor-account-journals/pages/workflow/contributor-account-journal-workflow.page";
import {
    ContributorAccountJournalAssignedTaskPage
} from "@app/accounting/contributor-account-journals/pages/inbox/contributor-account-journal-assigned-task.page";
import {
    ContributorAccountJournalPooledTaskPage
} from "@app/accounting/contributor-account-journals/pages/inbox/contributor-account-journal-pooled-task.page";
import {
    ContributorAccountJournalArchivedRecordPage
} from "@app/accounting/contributor-account-journals/pages/inbox/contributor-account-journal-archived-record.page";
import {
    ContributorAccountJournalTaskStarterPage
} from "@app/accounting/contributor-account-journals/pages/workflow/contributor-account-journal-task-starter.page";
import {
    ContributorAccountJournalPage
} from "@app/accounting/contributor-account-journals/pages/workflow/contributor-account-journal.page";
import {
    ContributorAccountJournalTaskPage
} from "@app/accounting/contributor-account-journals/pages/workflow/contributor-account-journal-task.page";
import {
    ContributorAccountJournalTaskDetailPage
} from "@app/accounting/contributor-account-journals/pages/workflow/contributor-account-journal-task-detail.page";
import {
    ContributorAccountJournalDraftPage
} from "@app/accounting/contributor-account-journals/pages/workflow/contributor-account-journal-draft.page";
import {
    ContributorAccountJournalEffects
} from "@app/accounting/contributor-account-journals/store/contributor-account-journal.effect";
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
import {ContributorAccountJournalCategoryPipe} from "@app/shared/pipes/contributor-account-journal-category.pipe";
import {
    ContributorAccountJournalRegisterPage
} from "@app/accounting/contributor-account-journals/pages/workflow/contributor-account-journal-register.page";
import {
    ContributorAccountJournalCheckPage
} from "@app/accounting/contributor-account-journals/pages/workflow/contributor-account-journal-check.page";
import {MonthlyClosingCheckPage} from "@app/accounting/monthly-closings/pages/workflow/monthly-closing-check.page";
import {YearlyClosingRegisterPage} from "@app/accounting/yearly-closings/pages/workflow/yearly-closing-register.page";
import {YearlyClosingCheckPage} from "@app/accounting/yearly-closings/pages/workflow/yearly-closing-check.page";
import {
    ContributorAccountJournalTransactionEditorDialog
} from "@app/accounting/contributor-account-journals/components/contributor-account-journal-transaction-editor.dialog";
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
            ContributorAccountJournalEffects,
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
        ContributorAccountJournalCategorySelect,
        ContributorAccountJournalEditorDialog,
        ContributorAccountJournalEntryEditorDialog,
        ContributorAccountJournalTransactionEditorDialog,
        ContributorAccountJournalSidebar,
        ContributorAccountJournalInboxPage,
        ContributorAccountJournalWorkflowPage,
        ContributorAccountJournalAssignedTaskPage,
        ContributorAccountJournalPooledTaskPage,
        ContributorAccountJournalArchivedRecordPage,
        ContributorAccountJournalTaskStarterPage,
        ContributorAccountJournalPage,
        ContributorAccountJournalTaskPage,
        ContributorAccountJournalTaskDetailPage,
        ContributorAccountJournalDraftPage,
        ContributorAccountJournalRegisterPage,
        ContributorAccountJournalCheckPage,
        ContributorAccountJournalRecordDetailPage,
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
        ContributorAccountJournalCategoryPipe,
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
