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

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        PaymentRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            VoucherEffects,
            DisbursementEffects,
        ]),
    ],
    declarations: [
        VoucherListPage,
        VoucherDetailPage,
        DisbursementGeneratorPage,
        DisbursementListPage,
        DisbursementDetailPage,
    ],
    exports: [],
    providers: [
        PaymentService
    ]
})
export class PaymentModule {
    constructor() {
    }
}
