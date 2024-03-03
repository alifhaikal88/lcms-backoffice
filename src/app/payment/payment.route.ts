import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {VoucherListPage} from "@app/payment/vouchers/pages/voucher-list.page";
import {VoucherDetailPage} from "@app/payment/vouchers/pages/voucher-detail.page";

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
    ])],
    exports: [RouterModule]
})
export class PaymentRoutingModule {
}
