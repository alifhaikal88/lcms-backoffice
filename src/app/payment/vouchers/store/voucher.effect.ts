import {Injectable} from "@angular/core";
import {Actions, createEffect, ofType} from "@ngrx/effects";
import {Router} from "@angular/router";
import {select, Store} from "@ngrx/store";
import {PaymentService} from "@app/services/payment.service";
import {lookupContributorsErrorAction} from "@app/registry/contributors/state/contributor.action";
import {catchError, concatMap, map, switchMap, withLatestFrom} from "rxjs/operators";
import {of} from "rxjs";
import {
    findVoucherByUuidAction,
    findVoucherByUuidErrorAction,
    findVoucherByUuidSuccessAction,
    findPagedVouchersAction,
    findPagedVouchersSuccessAction,
} from "@app/payment/vouchers/store/voucher.action";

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
}
