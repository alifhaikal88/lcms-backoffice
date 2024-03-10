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
import {ReferralEditorDialog} from "@app/payment/referrals/components/referral-editor.dialog";
import {ReferralSidebar} from "@app/payment/referrals/components/referral.sidebar";
import {ReferralInboxPage} from "@app/payment/referrals/pages/inbox/referral-inbox.page";
import {ReferralWorkflowPage} from "@app/payment/referrals/pages/workflow/referral-workflow.page";
import {ReferralAssignedTaskPage} from "@app/payment/referrals/pages/inbox/referral-assigned-task.page";
import {ReferralPooledTaskPage} from "@app/payment/referrals/pages/inbox/referral-pooled-task.page";
import {ReferralArchivedRecordPage} from "@app/payment/referrals/pages/inbox/referral-archived-record.page";
import {ReferralTaskStarterPage} from "@app/payment/referrals/pages/workflow/referral-task-starter.page";
import {ReferralPage} from "@app/payment/referrals/pages/workflow/referral.page";
import {ReferralTaskPage} from "@app/payment/referrals/pages/workflow/referral-task.page";
import {ReferralTaskDetailPage} from "@app/payment/referrals/pages/workflow/referral-task-detail.page";
import {ReferralDraftPage} from "@app/payment/referrals/pages/workflow/referral-draft.page";
import {ReferralCheckPage} from "@app/payment/referrals/pages/workflow/referral-check.page";
import {ReferralRecordDetailPage} from "@app/payment/referrals/pages/archive/referral-record-detail.page";
import {ReferralTypeSelect} from "@app/payment/referrals/components/referral-type.select";
import {ReferralRegisterPage} from "@app/payment/referrals/pages/workflow/referral-register.page";
import {ReferralRecipientEditorDialog} from "@app/payment/referrals/components/referral-recipient-editor.dialog";
import {ReferralType} from "@app/shared/models/referral-type.enum";
import {ReferralTypePipe} from "@app/shared/pipes/referral-type.pipe";
import {ReferralEffects} from "@app/payment/referrals/store/referral.effect";
import {PaymentMethodPipe} from "@app/shared/pipes/payment-method.pipe";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        PaymentRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            ReferralEffects,
            VoucherEffects,
            DisbursementEffects,
        ]),
    ],
    declarations: [
        // referral
        // dividend calculation
        ReferralRecipientEditorDialog,
        ReferralEditorDialog,
        ReferralTypeSelect,
        ReferralSidebar,
        ReferralInboxPage,
        ReferralWorkflowPage,
        ReferralAssignedTaskPage,
        ReferralPooledTaskPage,
        ReferralArchivedRecordPage,
        ReferralTaskStarterPage,
        ReferralPage,
        ReferralTaskPage,
        ReferralTaskDetailPage,
        ReferralDraftPage,
        ReferralRegisterPage,
        ReferralCheckPage,
        ReferralRecordDetailPage,

        // voucher
        VoucherListPage,
        VoucherDetailPage,
        // disbursement
        DisbursementGeneratorPage,
        DisbursementListPage,
        DisbursementDetailPage,
    ],
    exports: [],
    providers: [
        PaymentMethodPipe,
        ReferralTypePipe,
        PaymentService
    ]
})
export class PaymentModule {
    constructor() {
    }
}
