import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {PaymentService} from '@app/services/payment.service';
import {Router} from "@angular/router";
import {
    findPaymentBudgetByUuidAction,
    findPaymentBudgetByUuidErrorAction,
    findPaymentBudgetByUuidSuccessAction,
    findPaymentBudgetsAction,
    findPaymentBudgetsErrorAction,
    findPaymentBudgetsSuccessAction,
    findTodayPaymentBudgetAction,
    findTodayPaymentBudgetSuccessAction,
    findVouchersAction,
    findVouchersErrorAction,
    findVouchersSuccessAction,
} from "@app/payment/payment-budgets/store/payment-budget.action";
import {toastErrorAction} from "@app/shared/store/toast.action";

@Injectable()
export class PaymentBudgetEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private paymentService: PaymentService) {
    }

    findPagedPaymentBudget$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPaymentBudgetsAction),
            switchMap(action => this.paymentService.findPaymentBudgets(action.month, action.year)
                .pipe(
                    map((budgets) => findPaymentBudgetsSuccessAction({budgets: budgets})),
                    catchError(error => of(findPaymentBudgetsErrorAction(error)))
                )
            )
        ));

    findPaymentBudgetByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPaymentBudgetByUuidAction),
            switchMap(action => this.paymentService.findPaymentBudgetByUuid(action.uuid)
                .pipe(
                    map((budget) => findPaymentBudgetByUuidSuccessAction(budget)),
                    catchError(error => of(findPaymentBudgetByUuidErrorAction(error))))),
        ));

    // updatePaymentBudget$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(updatePaymentBudgetAction),
    //         switchMap((paymentBudget: PaymentBudget) => this.paymentService.updatePaymentBudget(paymentBudget)
    //             .pipe(
    //                 mergeMap((success) => [
    //                     updatePaymentBudgetSuccessAction(success),
    //                     findPagedPaymentBudgetsAction({filter: '', limit: 100, page: 1}),
    //                     toastSuccessAction({
    //                         payload: {
    //                             life: 2000,
    //                             severity: 'success',
    //                             summary: 'Success',
    //                             detail: 'Business year has been saved'
    //                         }
    //                     }),
    //                 ]),
    //                 catchError(err => of(
    //                     updatePaymentBudgetErrorAction(err),
    //                     toastErrorAction({
    //                         payload: {
    //                             life: 5000,
    //                             severity: 'error',
    //                             summary: 'Fail',
    //                             detail: err.error.message
    //                         }
    //                     })))
    //             ))));
// payments

    findVouchers$ = createEffect(() =>
        this.action$.pipe(
            ofType(findVouchersAction),
            switchMap(budget => this.paymentService.findVouchers(budget)
                .pipe(
                    map((vouchers) => findVouchersSuccessAction({vouchers: vouchers})),
                    catchError(error => of(findVouchersErrorAction(error)))
                )
            )
        ));


    // budget
    findTodayPaymentBudgets$ = createEffect(() =>
        this.action$.pipe(
            ofType(findTodayPaymentBudgetAction),
            switchMap(todayPayment =>
                this.paymentService.findTodayPaymentBudget()
                    .pipe(
                        map(result => findTodayPaymentBudgetSuccessAction(result)),
                        catchError(err => of(toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                    )
            )
        ));
}
