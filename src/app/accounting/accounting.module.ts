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
    PartnerPaymentTransactionEditorDialog
} from "@app/payment/partner-payments/components/partner-payment-transaction-editor.dialog";
import {PartnerPaymentEditorDialog} from "@app/payment/partner-payments/components/partner-payment-editor.dialog";
import {PartnerPaymentSidebar} from "@app/payment/partner-payments/components/partner-payment.sidebar";
import {PartnerPaymentInboxPage} from "@app/payment/partner-payments/pages/inbox/partner-payment-inbox.page";
import {PartnerPaymentWorkflowPage} from "@app/payment/partner-payments/pages/workflow/partner-payment-workflow.page";
import {
    PartnerPaymentAssignedTaskPage
} from "@app/payment/partner-payments/pages/inbox/partner-payment-assigned-task.page";
import {PartnerPaymentPooledTaskPage} from "@app/payment/partner-payments/pages/inbox/partner-payment-pooled-task.page";
import {
    PartnerPaymentArchivedRecordPage
} from "@app/payment/partner-payments/pages/inbox/partner-payment-archived-record.page";
import {
    PartnerPaymentTaskStarterPage
} from "@app/payment/partner-payments/pages/workflow/partner-payment-task-starter.page";
import {PartnerPaymentPage} from "@app/payment/partner-payments/pages/workflow/partner-payment.page";
import {PartnerPaymentTaskPage} from "@app/payment/partner-payments/pages/workflow/partner-payment-task.page";
import {
    PartnerPaymentTaskDetailPage
} from "@app/payment/partner-payments/pages/workflow/partner-payment-task-detail.page";
import {PartnerPaymentDraftPage} from "@app/payment/partner-payments/pages/workflow/partner-payment-draft.page";
import {
    PartnerPaymentRecordDetailPage
} from "@app/payment/partner-payments/pages/archive/partner-payment-record-detail.page";
import {PartnerPaymentReportPage} from "@app/payment/partner-payments/pages/inbox/partner-payment-report.page";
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
            GazetteDeclarationEffects,
        ]),
    ],
    declarations: [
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
        AccountingService,
        PaymentService,
        RegistryService,
    ]
})
export class AccountingModule {
    constructor() {
    }
}
