import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {PaymentService} from "@app/services/payment.service";
import {VoucherEffects} from "@app/payment/vouchers/store/voucher.effect";
import {VoucherListPage} from "@app/payment/vouchers/pages/voucher-list.page";
import {VoucherDetailPage} from "@app/payment/vouchers/pages/voucher-detail.page";
import {PaymentRoutingModule} from "@app/payment/payment.route";
import {FEATURE_NAME, reducers} from "@app/payment/payment.state";
import {DisbursementListPage} from "@app/payment/disbursements/pages/disbursement-list.page";
import {DisbursementDetailPage} from "@app/payment/disbursements/pages/disbursement-detail.page";
import {DisbursementGeneratorPage} from "@app/payment/disbursements/pages/disbursement-generator.page";
import {DisbursementEffects} from "@app/payment/disbursements/store/disbursement.effect";
import {ReferralPaymentInboxPage} from "@app/payment/referral-payments/pages/inbox/referral-payment-inbox.page";
import {
    ReferralPaymentWorkflowPage
} from "@app/payment/referral-payments/pages/workflow/referral-payment-workflow.page";
import {
    ReferralPaymentAssignedTaskPage
} from "@app/payment/referral-payments/pages/inbox/referral-payment-assigned-task.page";
import {
    ReferralPaymentPooledTaskPage
} from "@app/payment/referral-payments/pages/inbox/referral-payment-pooled-task.page";
import {
    ReferralPaymentArchivedRecordPage
} from "@app/payment/referral-payments/pages/inbox/referral-payment-archived-record.page";
import {
    ReferralPaymentTaskStarterPage
} from "@app/payment/referral-payments/pages/workflow/referral-payment-task-starter.page";
import {ReferralPaymentPage} from "@app/payment/referral-payments/pages/workflow/referral-payment.page";
import {ReferralPaymentTaskPage} from "@app/payment/referral-payments/pages/workflow/referral-payment-task.page";
import {
    ReferralPaymentTaskDetailPage
} from "@app/payment/referral-payments/pages/workflow/referral-payment-task-detail.page";
import {ReferralPaymentDraftPage} from "@app/payment/referral-payments/pages/workflow/referral-payment-draft.page";
import {ReferralPaymentCheckPage} from "@app/payment/referral-payments/pages/workflow/referral-payment-check.page";
import {
    ReferralPaymentRecordDetailPage
} from "@app/payment/referral-payments/pages/archive/referral-payment-record-detail.page";
import {PaymentMethodPipe} from "@app/shared/pipes/payment-method.pipe";
import {PartnerEffects} from "@app/payment/partners/store/partner.effect";
import {PartnerListPage} from "@app/payment/partners/pages/partner-list.page";
import {PartnerDetailPage} from "@app/payment/partners/pages/partner-detail.page";
import {PartnerLookup} from "@app/payment/partners/components/partner.lookup";
import {ReferralPaymentEffects} from "@app/payment/referral-payments/store/referral-payment.effect";
import {
    ReferralPaymentRegisterPage
} from "@app/payment/referral-payments/pages/workflow/referral-payment-register.page";
import {ReferralPaymentSidebar} from "@app/payment/referral-payments/components/referral-payment.sidebar";
import {
    ReferralPaymentRecipientEditorDialog
} from "@app/payment/referral-payments/components/referral-payment-recipient-editor.dialog";
import {ReferralPaymentEditorDialog} from "@app/payment/referral-payments/components/referral-payment-editor.dialog";
import {PaymentTypeSelect} from "@app/payment/payments/components/payment-type.select";
import {PartnerPaymentEffects} from "@app/payment/partner-payments/store/partner-payment.effect";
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
import {DisbursementSettingsPage} from "@app/payment/disbursements/pages/disbursement-settings.page";
import {PartnerPaymentReportPage} from "@app/payment/partner-payments/pages/inbox/partner-payment-report.page";
import {
    ReferralPaymentTransactionEditorDialog
} from "@app/payment/referral-payments/components/referral-payment-transaction-editor.dialog";
import {
    ReferralPaymentRecipientEntryEditorDialog
} from "@app/payment/referral-payments/components/referral-payment-recipient-entry-editor.dialog";
import {RegistryModule} from "@app/registry/registry.module";
import {
    PartnerPaymentTransactionEditorDialog
} from "@app/payment/partner-payments/components/partner-payment-transaction-editor.dialog";
import {PaymentTypePipe} from "@app/shared/pipes/payment-type.pipe";
import {PaymentCategoryPipe} from "@app/shared/pipes/payment-category,pipe";
import {PaymentBudgetEffects} from "@app/payment/payment-budgets/store/payment-budget.effect";
import {PaymentBudgetEditorDialog} from "@app/payment/payment-budgets/components/payment-budget-editor.dialog";
import {PaymentBudgetListPage} from "@app/payment/payment-budgets/pages/payment-budget-list.page";
import {PaymentBudgetDetailPage} from "@app/payment/payment-budgets/pages/payment-budget-detail.page";
import {VoucherTypeSelect} from "@app/payment/vouchers/components/voucher-type.select";
import {VoucherTypePipe} from "@app/shared/pipes/voucher-type.pipe";
import {VoucherStatusPipe} from "@app/shared/pipes/voucher-status.pipe";
import {VoucherStatusSelect} from "@app/payment/vouchers/components/voucher-status.select";
import {VoucherTypeMultiselect} from "@app/payment/vouchers/components/voucher-type.multiselect";
import {VoucherStatusMultiselect} from "@app/payment/vouchers/components/voucher-status.multiselect";
import {PartnerStatusPipe} from "@app/shared/pipes/partner-status.pipe";
import {PartnerStatusSelect} from "@app/payment/partners/components/partner-status.select";
import {PartnerStatementViewerDialog} from "@app/payment/partners/components/partner-statement-viewer.dialog";
import {PartnerGarnishmentEffects} from "@app/payment/partner-garnishments/store/partner-garnishment.effect";
import {
    PartnerGarnishmentEditorDialog
} from "@app/payment/partner-garnishments/components/partner-garnishment-editor.dialog";
import {
    PartnerGarnishmentTransactionEditorDialog
} from "@app/payment/partner-garnishments/components/partner-garnishment-transaction-editor.dialog";
import {PartnerGarnishmentSidebar} from "@app/payment/partner-garnishments/components/partner-garnishment.sidebar";
import {
    PartnerGarnishmentInboxPage
} from "@app/payment/partner-garnishments/pages/inbox/partner-garnishment-inbox.page";
import {
    PartnerGarnishmentWorkflowPage
} from "@app/payment/partner-garnishments/pages/workflow/partner-garnishment-workflow.page";
import {
    PartnerGarnishmentAssignedTaskPage
} from "@app/payment/partner-garnishments/pages/inbox/partner-garnishment-assigned-task.page";
import {
    PartnerGarnishmentPooledTaskPage
} from "@app/payment/partner-garnishments/pages/inbox/partner-garnishment-pooled-task.page";
import {
    PartnerGarnishmentArchivedRecordPage
} from "@app/payment/partner-garnishments/pages/inbox/partner-garnishment-archived-record.page";
import {
    PartnerGarnishmentTaskStarterPage
} from "@app/payment/partner-garnishments/pages/workflow/partner-garnishment-task-starter.page";
import {PartnerGarnishmentPage} from "@app/payment/partner-garnishments/pages/workflow/partner-garnishment.page";
import {
    PartnerGarnishmentTaskPage
} from "@app/payment/partner-garnishments/pages/workflow/partner-garnishment-task.page";
import {
    PartnerGarnishmentTaskDetailPage
} from "@app/payment/partner-garnishments/pages/workflow/partner-garnishment-task-detail.page";
import {
    PartnerGarnishmentDraftPage
} from "@app/payment/partner-garnishments/pages/workflow/partner-garnishment-draft.page";
import {
    PartnerGarnishmentRecordDetailPage
} from "@app/payment/partner-garnishments/pages/archive/partner-garnishment-record-detail.page";
import {
    PartnerGarnishmentReportPage
} from "@app/payment/partner-garnishments/pages/inbox/partner-garnishment-report.page";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        RegistryModule,
        PaymentRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            PartnerEffects,
            PartnerGarnishmentEffects,
            PartnerPaymentEffects,
            ReferralPaymentEffects,
            PaymentBudgetEffects,
            VoucherEffects,
            DisbursementEffects,
        ]),
    ],
    declarations: [
        // partners
        PartnerStatusSelect,
        PartnerListPage,
        PartnerDetailPage,
        PartnerLookup,
        PartnerStatementViewerDialog,
        // partner garnishment
        PartnerGarnishmentTransactionEditorDialog,
        PartnerGarnishmentEditorDialog,
        PartnerGarnishmentSidebar,
        PartnerGarnishmentInboxPage,
        PartnerGarnishmentWorkflowPage,
        PartnerGarnishmentAssignedTaskPage,
        PartnerGarnishmentPooledTaskPage,
        PartnerGarnishmentArchivedRecordPage,
        PartnerGarnishmentTaskStarterPage,
        PartnerGarnishmentPage,
        PartnerGarnishmentTaskPage,
        PartnerGarnishmentTaskDetailPage,
        PartnerGarnishmentDraftPage,
        PartnerGarnishmentRecordDetailPage,
        PartnerGarnishmentReportPage,
        // payment
        PaymentTypeSelect,
        // payment budget
        // Payment budgets
        PaymentBudgetEditorDialog,
        PaymentBudgetListPage,
        PaymentBudgetDetailPage,
        // partner payment
        PartnerPaymentTransactionEditorDialog,
        PartnerPaymentEditorDialog,
        PartnerPaymentSidebar,
        PartnerPaymentInboxPage,
        PartnerPaymentWorkflowPage,
        PartnerPaymentAssignedTaskPage,
        PartnerPaymentPooledTaskPage,
        PartnerPaymentArchivedRecordPage,
        PartnerPaymentTaskStarterPage,
        PartnerPaymentPage,
        PartnerPaymentTaskPage,
        PartnerPaymentTaskDetailPage,
        PartnerPaymentDraftPage,
        PartnerPaymentRecordDetailPage,
        PartnerPaymentReportPage,
        // referral payment
        ReferralPaymentTransactionEditorDialog,
        ReferralPaymentRecipientEditorDialog,
        ReferralPaymentRecipientEntryEditorDialog,
        ReferralPaymentEditorDialog,
        ReferralPaymentSidebar,
        ReferralPaymentInboxPage,
        ReferralPaymentWorkflowPage,
        ReferralPaymentAssignedTaskPage,
        ReferralPaymentPooledTaskPage,
        ReferralPaymentArchivedRecordPage,
        ReferralPaymentTaskStarterPage,
        ReferralPaymentPage,
        ReferralPaymentTaskPage,
        ReferralPaymentTaskDetailPage,
        ReferralPaymentDraftPage,
        ReferralPaymentRegisterPage,
        ReferralPaymentCheckPage,
        ReferralPaymentRecordDetailPage,
        // voucher
        VoucherTypeSelect,
        VoucherStatusSelect,
        VoucherTypeMultiselect,
        VoucherStatusMultiselect,
        VoucherListPage,
        VoucherDetailPage,
        // disbursement
        DisbursementGeneratorPage,
        DisbursementListPage,
        DisbursementDetailPage,
        DisbursementSettingsPage,
    ],
    exports: [],
    providers: [
        VoucherTypePipe,
        VoucherStatusPipe,
        PaymentMethodPipe,
        PaymentCategoryPipe,
        PaymentTypePipe,
        PartnerStatusPipe,
        PaymentService
    ]
})
export class PaymentModule {
    constructor() {
    }
}
