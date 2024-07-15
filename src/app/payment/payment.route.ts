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
import {PartnerPaymentInboxPage} from "@app/payment/partner-payments/pages/inbox/partner-payment-inbox.page";
import {
    PartnerPaymentAssignedTaskPage
} from "@app/payment/partner-payments/pages/inbox/partner-payment-assigned-task.page";
import {PartnerPaymentPooledTaskPage} from "@app/payment/partner-payments/pages/inbox/partner-payment-pooled-task.page";
import {
    PartnerPaymentArchivedRecordPage
} from "@app/payment/partner-payments/pages/inbox/partner-payment-archived-record.page";
import {PartnerPaymentWorkflowPage} from "@app/payment/partner-payments/pages/workflow/partner-payment-workflow.page";
import {
    PartnerPaymentTaskStarterPage
} from "@app/payment/partner-payments/pages/workflow/partner-payment-task-starter.page";
import {
    PartnerPaymentTaskDetailPage
} from "@app/payment/partner-payments/pages/workflow/partner-payment-task-detail.page";
import {DisbursementSettingsPage} from "@app/payment/disbursements/pages/disbursement-settings.page";
import {PartnerPaymentReportPage} from "@app/payment/partner-payments/pages/inbox/partner-payment-report.page";
import {PaymentBudgetListPage} from "@app/payment/payment-budgets/pages/payment-budget-list.page";
import {PaymentBudgetDetailPage} from "@app/payment/payment-budgets/pages/payment-budget-detail.page";
import {
    PartnerGarnishmentInboxPage
} from "@app/payment/partner-garnishments/pages/inbox/partner-garnishment-inbox.page";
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
    PartnerGarnishmentReportPage
} from "@app/payment/partner-garnishments/pages/inbox/partner-garnishment-report.page";
import {
    PartnerGarnishmentWorkflowPage
} from "@app/payment/partner-garnishments/pages/workflow/partner-garnishment-workflow.page";
import {
    PartnerGarnishmentTaskStarterPage
} from "@app/payment/partner-garnishments/pages/workflow/partner-garnishment-task-starter.page";
import {
    PartnerGarnishmentTaskDetailPage
} from "@app/payment/partner-garnishments/pages/workflow/partner-garnishment-task-detail.page";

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
            path: 'partner-garnishments/inbox',
            data: {breadcrumb: 'Partner Garnishment'},
            component: PartnerGarnishmentInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: PartnerGarnishmentAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: PartnerGarnishmentPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: PartnerGarnishmentArchivedRecordPage,
                },
                {
                    path: 'report',
                    data: {breadcrumb: 'Reports'},
                    component: PartnerGarnishmentReportPage,
                },
            ]
        },
        {
            path: 'partner-garnishments/workflow',
            data: {breadcrumb: 'Partner Garnishment'},
            component: PartnerGarnishmentWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: PartnerGarnishmentTaskStarterPage,
                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: PartnerGarnishmentTaskDetailPage,
                },
            ]

        },
        {
            path: 'partner-payments/inbox',
            data: {breadcrumb: 'Partner Payment'},
            component: PartnerPaymentInboxPage,
            children: [
                {
                    path: '',
                    redirectTo: 'assigned',
                    pathMatch: 'full'
                },
                {
                    path: 'assigned',
                    data: {breadcrumb: 'My Tasks'},
                    component: PartnerPaymentAssignedTaskPage,
                },
                {
                    path: 'pooled',
                    data: {breadcrumb: 'Open Tasks'},
                    component: PartnerPaymentPooledTaskPage,
                },
                {
                    path: 'archived',
                    data: {breadcrumb: 'Archived Tasks'},
                    component: PartnerPaymentArchivedRecordPage,
                },
                {
                    path: 'report',
                    data: {breadcrumb: 'Reports'},
                    component: PartnerPaymentReportPage,
                },
            ]
        },
        {
            path: 'partner-payments/workflow',
            data: {breadcrumb: 'Partner Payment'},
            component: PartnerPaymentWorkflowPage,
            children: [
                {
                    path: 'new',
                    data: {breadcrumb: 'Start Task'},
                    component: PartnerPaymentTaskStarterPage,
                },
                {
                    path: 'task/:taskId',
                    data: {breadcrumb: 'Task Detail'},
                    component: PartnerPaymentTaskDetailPage,
                },
            ]

        },
        {
            path: 'referral-payments/inbox',
            data: {breadcrumb: 'Referral Payment'},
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
                {
                    path: 'report',
                    data: {breadcrumb: 'Reports'},
                    component: PartnerPaymentReportPage,
                },
            ]

        },
        {
            path: 'referral-payments/workflow',
            data: {breadcrumb: 'Referral Payment'},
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
            path: 'payment-budgets',
            data: {breadcrumb: 'Payment Budgets'},
            component: PaymentBudgetListPage,
        },
        {
            path: 'payment-budgets/:uuid',
            data: {breadcrumb: 'Payment Budget'},
            component: PaymentBudgetDetailPage,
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
            path: 'disbursements/settings',
            data: {breadcrumb: 'Disbursement Settings'},
            component: DisbursementSettingsPage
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
