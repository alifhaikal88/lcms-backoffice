import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {VoucherListPage} from "@app/payment/vouchers/pages/voucher-list.page";
import {VoucherDetailPage} from "@app/payment/vouchers/pages/voucher-detail.page";
import {DisbursementGeneratorPage} from "@app/payment/disbursements/pages/disbursement-generator.page";
import {DisbursementDetailPage} from "@app/payment/disbursements/pages/disbursement-detail.page";
import {DisbursementListPage} from "@app/payment/disbursements/pages/disbursement-list.page";

@NgModule({
    imports: [RouterModule.forChild([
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
