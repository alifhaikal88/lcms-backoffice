import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {VoucherListPage} from "@app/payment/vouchers/pages/voucher-list.page";
import {VoucherDetailPage} from "@app/payment/vouchers/pages/voucher-detail.page";
import {DisbursementGeneratorPage} from "@app/payment/disbursements/pages/disbursement-generator.page";
import {DisbursementDetailPage} from "@app/payment/disbursements/pages/disbursement-detail.page";
import {DisbursementListPage} from "@app/payment/disbursements/pages/disbursement-list.page";
import {PartnerListPage} from "@app/payment/partners/pages/partner-list.page";
import {PartnerDetailPage} from "@app/payment/partners/pages/partner-detail.page";
import {ReferralPaymentInboxPage} from "@app/payment/referral-payments/pages/inbox/referral-payment-inbox.page";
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
    ReferralPaymentWorkflowPage
} from "@app/payment/referral-payments/pages/workflow/referral-payment-workflow.page";
import {
    ReferralPaymentTaskStarterPage
} from "@app/payment/referral-payments/pages/workflow/referral-payment-task-starter.page";
import {
    ReferralPaymentTaskDetailPage
} from "@app/payment/referral-payments/pages/workflow/referral-payment-task-detail.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'partners',
            data: {breadcrumb: 'Partners'},
            component: PartnerListPage,
        },
        {
            path: 'partners/:uuid',
            data: {breadcrumb: 'Partner Detail'},
            component: PartnerDetailPage,
        },
        {
            path: 'referrals/inbox',
            data: {breadcrumb: 'Referral'},
            component: ReferralPaymentInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: ReferralPaymentAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: ReferralPaymentPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: ReferralPaymentArchivedRecordPage,
                },
            ]

        },
        {
            path: 'referrals/workflow',
            data: {breadcrumb: 'Referral'},
            component: ReferralPaymentWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: ReferralPaymentTaskStarterPage,
                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: ReferralPaymentTaskDetailPage,
                },
            ]

        },
        {
            path: 'vouchers',
            data: {breadcrumb: 'Voucher List'},
            component: VoucherListPage
        },
        {
            path: 'vouchers/:uuid',
            data: {breadcrumb: 'Voucher Detail'},
            component: VoucherDetailPage
        },
        {
            path: 'disbursements/generator',
            data: {breadcrumb: 'Disbursement Generator'},
            component: DisbursementGeneratorPage
        },
        {
            path: 'disbursements',
            data: {breadcrumb: 'Disbursement Generator'},
            component: DisbursementListPage
        },
        {
            path: 'disbursements/:uuid',
            data: {breadcrumb: 'Disbursement Detail'},
            component: DisbursementDetailPage
        },
    ])],
    exports: [RouterModule]
})
export class PaymentRoutingModule {
}
