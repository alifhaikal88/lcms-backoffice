import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {VoucherListPage} from "@app/payment/vouchers/pages/voucher-list.page";
import {VoucherDetailPage} from "@app/payment/vouchers/pages/voucher-detail.page";
import {DisbursementGeneratorPage} from "@app/payment/disbursements/pages/disbursement-generator.page";
import {DisbursementDetailPage} from "@app/payment/disbursements/pages/disbursement-detail.page";
import {DisbursementListPage} from "@app/payment/disbursements/pages/disbursement-list.page";
import {ReferralInboxPage} from "@app/payment/referrals/pages/inbox/referral-inbox.page";
import {ReferralAssignedTaskPage} from "@app/payment/referrals/pages/inbox/referral-assigned-task.page";
import {ReferralPooledTaskPage} from "@app/payment/referrals/pages/inbox/referral-pooled-task.page";
import {ReferralArchivedRecordPage} from "@app/payment/referrals/pages/inbox/referral-archived-record.page";
import {ReferralWorkflowPage} from "@app/payment/referrals/pages/workflow/referral-workflow.page";
import {ReferralTaskStarterPage} from "@app/payment/referrals/pages/workflow/referral-task-starter.page";
import {ReferralTaskDetailPage} from "@app/payment/referrals/pages/workflow/referral-task-detail.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'referrals/inbox',
            data: {breadcrumb: 'Referral'},
            component: ReferralInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: ReferralAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: ReferralPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: ReferralArchivedRecordPage,
                },
            ]

        },
        {
            path: 'referrals/workflow',
            data: {breadcrumb: 'Referral'},
            component: ReferralWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: ReferralTaskStarterPage,
                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: ReferralTaskDetailPage,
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
