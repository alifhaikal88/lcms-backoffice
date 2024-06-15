import {Injectable} from "@angular/core";
import {Actions, createEffect, ofType} from "@ngrx/effects";
import {Router} from "@angular/router";
import {select, Store} from "@ngrx/store";
import {PaymentService} from "@app/services/payment.service";
import {lookupContributorsErrorAction} from "@app/registry/contributors/store/contributor.action";
import {catchError, concatMap, map, switchMap, withLatestFrom} from "rxjs/operators";
import {of} from "rxjs";
import {
    cancelVoucherAction, cancelVouchersSuccessAction, dormantVoucherAction, dormantVouchersSuccessAction,
    findPagedVouchersAction,
    findPagedVouchersSuccessAction,
    findVoucherByUuidAction,
    findVoucherByUuidErrorAction,
    findVoucherByUuidSuccessAction,
} from "@app/payment/vouchers/store/voucher.action";
import {
    findDisbursementByUuidAction,
    processDisbursementAction,
    processDisbursementsSuccessAction
} from "@app/payment/disbursements/store/disbursement.action";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {toastErrorAction} from "@app/shared/store/toast.action";
import {selectDisbursement} from "@app/payment/disbursements/store/disbursement.selector";
import {TypedAction} from "@ngrx/store/src/models";
import {Disbursement} from "@app/shared/models/disbursement.model";
import {selectVoucher} from "@app/payment/vouchers/store/voucher.selector";
import {Voucher} from "@app/shared/models/voucher.model";

@Injectable()
export class VoucherEffects {

    constructor(private action$: Actions,
                private router: Router,
                private store: Store<any>,
                private paymentService: PaymentService) {
    }

    findPagedVouchers$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedVouchersAction),
            switchMap(action => this.paymentService.findPagedVouchers(action.filter, action.page)
                .pipe(
                    map((result) => findPagedVouchersSuccessAction(result)),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
        ));

    findVoucherByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findVoucherByUuidAction),
            switchMap(action => this.paymentService.findVoucherByUuid(action.uuid)
                .pipe(
                    map((processor) => findVoucherByUuidSuccessAction(processor)),
                    catchError(error => of(findVoucherByUuidErrorAction(error)))
                )
            ),
        ));

    // business
    cancelVoucher$ = createEffect(() =>
        this.action$.pipe(
            ofType(cancelVoucherAction),
            switchMap(voucher => this.paymentService.cancelVoucher(voucher)
                .pipe(
                    map((success: ApplicationSuccess) => cancelVouchersSuccessAction(success)),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )),
            withLatestFrom(this.store.pipe(select(selectVoucher))),
            concatMap(([, voucher]: [TypedAction<any>, Voucher]) => [
                findVoucherByUuidAction({uuid: voucher.uuid})
            ])
        ));

    dormantVoucher$ = createEffect(() =>
        this.action$.pipe(
            ofType(dormantVoucherAction),
            switchMap(voucher => this.paymentService.dormantVoucher(voucher)
                .pipe(
                    map((success: ApplicationSuccess) => dormantVouchersSuccessAction(success)),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )),
            withLatestFrom(this.store.pipe(select(selectVoucher))),
            concatMap(([, voucher]: [TypedAction<any>, Voucher]) => [
                findVoucherByUuidAction({uuid: voucher.uuid})
            ])
        ));

}
