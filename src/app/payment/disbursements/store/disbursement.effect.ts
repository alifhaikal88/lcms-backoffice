import {Injectable} from "@angular/core";
import {Actions, createEffect, ofType} from "@ngrx/effects";
import {Router} from "@angular/router";
import {select, Store} from "@ngrx/store";
import {PaymentService} from "@app/services/payment.service";
import {lookupContributorsErrorAction} from "@app/registry/contributors/store/contributor.action";
import {catchError, concatMap, map, switchMap, withLatestFrom} from "rxjs/operators";
import {of} from "rxjs";
import {
    addDisbursementItemAction,
    addDisbursementItemErrorAction,
    addDisbursementItemSuccessAction,
    deleteDisbursementItemAction,
    deleteDisbursementItemErrorAction,
    deleteDisbursementItemSuccessAction,
    findDisbursementByUuidAction,
    findDisbursementByUuidErrorAction,
    findDisbursementByUuidSuccessAction,
    findDisbursementItemsAction,
    findDisbursementItemsErrorAction,
    findDisbursementItemsSuccessAction,
    findPagedDisbursementsAction,
    findPagedDisbursementsSuccessAction,
    findSequenceGeneratorsAction,
    findSequenceGeneratorsErrorAction,
    findSequenceGeneratorsSuccessAction,
    findUndisbursedVouchersAction,
    findUndisbursedVouchersErrorAction,
    findUndisbursedVouchersSuccessAction,
    generateDisbursementAction,
    generateDisbursementsSuccessAction,
    processDisbursementAction,
    processDisbursementsSuccessAction,
    updateDisbursementItemAction,
    updateDisbursementItemErrorAction,
    updateDisbursementItemSuccessAction,
    updateSequenceGeneratorsAction,
    updateSequenceGeneratorsErrorAction,
    updateSequenceGeneratorsSuccessAction,
} from "@app/payment/disbursements/store/disbursement.action";
import {TypedAction} from "@ngrx/store/src/models";
import {Disbursement} from "@app/shared/models/disbursement.model";
import {selectDisbursement} from "@app/payment/disbursements/store/disbursement.selector";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {toastErrorAction} from "@app/shared/store/toast.action";

@Injectable()
export class DisbursementEffects {

    constructor(private action$: Actions,
                private router: Router,
                private store: Store<any>,
                private paymentService: PaymentService) {
    }

    findPagedDisbursements$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedDisbursementsAction),
            switchMap(action => this.paymentService.findPagedDisbursements(
                action.filter,
                action.paymentMethod,
                action.fromDate,
                action.toDate,
                action.page)
                .pipe(
                    map((result) => findPagedDisbursementsSuccessAction(result)),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
        ));

    findDisbursementByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDisbursementByUuidAction),
            switchMap(action => this.paymentService.findDisbursementByUuid(action.uuid)
                .pipe(
                    map((processor) => findDisbursementByUuidSuccessAction(processor)),
                    catchError(error => of(findDisbursementByUuidErrorAction(error)))
                )
            ),
        ));


    // items

    findDisbursementItems$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDisbursementItemsAction),
            switchMap(disbursement => this.paymentService.findDisbursementItems(disbursement)
                .pipe(
                    map((result) => findDisbursementItemsSuccessAction({items: result})),
                    catchError(error => of(findDisbursementItemsErrorAction(error))))),
        ));


    addDisbursementItem$ = createEffect(() =>
        this.action$.pipe(
            ofType(addDisbursementItemAction),
            switchMap(action => this.paymentService.addDisbursementItem(action.disbursement, action.item)
                .pipe(
                    map(success => addDisbursementItemSuccessAction(success)),
                    catchError(error => of(addDisbursementItemErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectDisbursement))),
            concatMap(([, disbursement]: [TypedAction<any>, Disbursement]) => [
                findDisbursementByUuidAction({uuid: disbursement.uuid})
            ])
        ));

    updateDisbursementItem$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateDisbursementItemAction),
            switchMap(action => this.paymentService.updateDisbursementItem(action.disbursement, action.item)
                .pipe(
                    map(success => updateDisbursementItemSuccessAction(success)),
                    catchError(error => of(updateDisbursementItemErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectDisbursement))),
            concatMap(([, disbursement]: [TypedAction<any>, Disbursement]) => [
                findDisbursementByUuidAction({uuid: disbursement.uuid})
            ])
        ));

    deleteDisbursementItem$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteDisbursementItemAction),
            switchMap(action => this.paymentService.deleteDisbursementItem(action.disbursement, action.item)
                .pipe(
                    map(success => deleteDisbursementItemSuccessAction(success)),
                    catchError(error => of(deleteDisbursementItemErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectDisbursement))),
            concatMap(([, disbursement]: [TypedAction<any>, Disbursement]) => [
                findDisbursementByUuidAction({uuid: disbursement.uuid})
            ])
        ));

    // undisbursed
    findUndisbursedVouchers$ = createEffect(() =>
        this.action$.pipe(
            ofType(findUndisbursedVouchersAction),
            switchMap(action => this.paymentService.findUndisbursedVouchers(
                action.cappedAmount,
                action.voucherDate,
                action.paymentMethod,
                action.voucherType)
                .pipe(
                    map((result) => findUndisbursedVouchersSuccessAction({vouchers: result})),
                    catchError(error => of(findUndisbursedVouchersErrorAction(error))))),
        ));


    // business
    generateDisbursement$ = createEffect(() =>
        this.action$.pipe(
            ofType(generateDisbursementAction),
            switchMap(generator => this.paymentService.generateDisbursement(generator)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['payment/disbursements/', success.result]);
                        return generateDisbursementsSuccessAction(success);
                    }),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                ))
        ));

    processDisbursement$ = createEffect(() =>
        this.action$.pipe(
            ofType(processDisbursementAction),
            switchMap(disbursement => this.paymentService.processDisbursement(disbursement)
                .pipe(
                    map((success: ApplicationSuccess) => processDisbursementsSuccessAction(success)),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )),
            withLatestFrom(this.store.pipe(select(selectDisbursement))),
            concatMap(([, disbursement]: [TypedAction<any>, Disbursement]) => [
                findDisbursementByUuidAction({uuid: disbursement.uuid})
            ])
        ));



    findSequenceGenerators$ = createEffect(() =>
        this.action$.pipe(
            ofType(findSequenceGeneratorsAction),
            switchMap(disbursement => this.paymentService.findSequenceGenerators()
                .pipe(
                    map((result) => findSequenceGeneratorsSuccessAction({generators: result})),
                    catchError(error => of(findSequenceGeneratorsErrorAction(error))))),
        ));

    updateSequenceGenerators$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateSequenceGeneratorsAction),
            switchMap(action => this.paymentService.updateSequenceGenerators(action.generators)
                .pipe(
                    map(success => updateSequenceGeneratorsSuccessAction(success)),
                    catchError(error => of(updateSequenceGeneratorsErrorAction(error)))
                )
            ),
        ));


    //
    // // budget
    // findWithdrawalBudgets$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(findTodayWithdrawalBudgetAction),
    //         switchMap(todayWithdrawal =>
    //             this.withdrawalService.findTodayWithdrawalBudget()
    //                 .pipe(
    //                     map(result => findTodayWithdrawalBudgetSuccessAction(result)),
    //                     catchError(err => of(toastErrorAction({
    //                         payload: {
    //                             life: 5000,
    //                             severity: 'error',
    //                             summary: 'Fail',
    //                             detail: err.error.message
    //                         }
    //                     })))
    //                 )
    //         )
    //     ));
}
