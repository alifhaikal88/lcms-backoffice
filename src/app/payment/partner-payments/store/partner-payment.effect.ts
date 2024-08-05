import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {PaymentService} from '@app/services/payment.service';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    claimPartnerPaymentTaskAction,
    claimPartnerPaymentTaskSuccessAction,
    completePartnerPaymentTaskAction,
    completePartnerPaymentTaskSuccessAction,
    countPartnerPaymentTaskAction,
    countPartnerPaymentTaskSuccessAction,
    findArchivedPartnerPaymentsAction,
    findArchivedPartnerPaymentsSuccessAction,
    findAssignedPartnerPaymentsAction,
    findAssignedPartnerPaymentsSuccessAction,
    findPagedPartnerPaymentsAction,
    findPagedPartnerPaymentsSuccessAction,
    findPartnerPaymentByReferenceNoAction,
    findPartnerPaymentByReferenceNoErrorAction,
    findPartnerPaymentByReferenceNoSuccessAction,
    findPartnerPaymentRecordByRecordIdAction,
    findPartnerPaymentRecordByRecordIdSuccessAction,
    findPartnerPaymentTaskByTaskIdAction,
    findPartnerPaymentTaskByTaskIdSuccessAction,
    findPartnerPaymentWithdrawalsAction,
    findPartnerPaymentWithdrawalsErrorAction,
    findPartnerPaymentWithdrawalsSuccessAction,
    findPooledPartnerPaymentsAction,
    findPooledPartnerPaymentsSuccessAction,
    findUndisbursedAtm101WithdrawalsAction,
    findUndisbursedAtm101WithdrawalsErrorAction,
    findUndisbursedAtm101WithdrawalsSuccessAction,
    findUndisbursedKwdsWithdrawalsAction,
    findUndisbursedKwdsWithdrawalsErrorAction,
    findUndisbursedKwdsWithdrawalsSuccessAction,
    releasePartnerPaymentTaskAction,
    releasePartnerPaymentTaskSuccessAction,
    removePartnerPaymentTaskAction,
    removePartnerPaymentTaskSuccessAction,
    startPartnerPaymentTaskAction,
    startPartnerPaymentTaskSuccessAction,
    updatePartnerPaymentAction,
    updatePartnerPaymentSuccessAction,
} from '@app/payment/partner-payments/store/partner-payment.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {selectPartnerPayment} from "@app/payment/partner-payments/store/partner-payment.selector";
import {PartnerPayment} from "@app/shared/models/partner-payment.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    addPaymentTransactionAction,
    addPaymentTransactionErrorAction,
    addPaymentTransactionSuccessAction,
    deletePaymentTransactionAction,
    deletePaymentTransactionErrorAction,
    deletePaymentTransactionSuccessAction,
    findPaymentDocumentsAction,
    findPaymentDocumentsSuccessAction,
    findPaymentTransactionsAction,
    findPaymentTransactionsErrorAction,
    findPaymentTransactionsSuccessAction,
    findReferralPaymentByReferenceNoAction,
    updatePaymentTransactionAction,
    updatePaymentTransactionErrorAction,
    updatePaymentTransactionSuccessAction
} from "@app/payment/referral-payments/store/referral-payment.action";
import {selectReferralPayment} from "@app/payment/referral-payments/store/referral-payment.selector";
import {Payment} from "@app/shared/models/payment.model";

@Injectable()
export class PartnerPaymentEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private paymentService: PaymentService,
                private withdrawalService: WithdrawalService) {
    }

    findPartnerPaymentByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPartnerPaymentByReferenceNoAction),
            switchMap(action => this.paymentService.findPartnerPaymentByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findPartnerPaymentByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findPartnerPaymentByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedPartnerPaymentTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedPartnerPaymentsAction),
            switchMap(action => this.paymentService.findAssignedPartnerPayments(action.filter, action.limit, action.page)
                .pipe(
                    map(result => findAssignedPartnerPaymentsSuccessAction(result)),
                    catchError(err => of(
                        findPartnerPaymentByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledPartnerPaymentTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledPartnerPaymentsAction),
            switchMap(action => this.paymentService.findPooledPartnerPayments(action.filter, action.limit, action.page)
                .pipe(
                    map(result => findPooledPartnerPaymentsSuccessAction(result)),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )
            ))
    );


    findArchivedPartnerPayments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findArchivedPartnerPaymentsAction),
            switchMap(action =>
                this.paymentService.findArchivedPartnerPayments(
                    action.filter,
                    action.fromDate,
                    action.toDate,
                    action.flowState,
                    action.limit,
                    action.page
                ).pipe(
                    map(result => findArchivedPartnerPaymentsSuccessAction(result)),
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

    findPartnerPaymentTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findPartnerPaymentTaskByTaskIdAction),
            switchMap(action => this.paymentService.findPartnerPaymentTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findPartnerPaymentTaskByTaskIdSuccessAction(task)),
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

    findPartnerPaymentRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findPartnerPaymentRecordByRecordIdAction),
            switchMap(action =>
                this.paymentService.findPartnerPaymentRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findPartnerPaymentRecordByRecordIdSuccessAction(record)),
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

    findPagedPartnerPayments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedPartnerPaymentsAction),
            switchMap(action =>
                this.paymentService.findPagedPartnerPayments(action.filter, action.limit, action.page)
                    .pipe(
                        map(result => findPagedPartnerPaymentsSuccessAction(result)),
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


    startPartnerPaymentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startPartnerPaymentTaskAction),
            switchMap(starter => this.paymentService.startPartnerPaymentTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['payment/partner-payments/workflow/task', success.result]);
                        return startPartnerPaymentTaskSuccessAction(success);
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


    completePartnerPaymentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completePartnerPaymentTaskAction),
            switchMap(action => this.paymentService.completePartnerPaymentTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['payment/partner-payments/inbox/assigned']);
                        return completePartnerPaymentTaskSuccessAction(success);
                    }),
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


    claimPartnerPaymentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimPartnerPaymentTaskAction),
            switchMap(action =>
                this.paymentService.claimPartnerPaymentTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['payment/partner-payments/inbox/assigned']);
                            return claimPartnerPaymentTaskSuccessAction(success);
                        }),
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

    releasePartnerPaymentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releasePartnerPaymentTaskAction),
            switchMap(action =>
                this.paymentService.releasePartnerPaymentTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['payment/partner-payment-tasks/inbox/assigned']);
                            return releasePartnerPaymentTaskSuccessAction(success);
                        }),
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


    removePartnerPaymentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removePartnerPaymentTaskAction),
            switchMap(action => this.paymentService.removePartnerPaymentTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['payment/partner-payment-tasks/inbox/assigned']);
                        return removePartnerPaymentTaskSuccessAction(success);
                    }),
                    catchError(err => of(toastErrorAction({
                        payload: {
                            life: 5000,
                            severity: 'error',
                            summary: 'Fail',
                            detail: err.error.message
                        }
                    })))
                )),
        ));


    updatePartnerPayment$ = createEffect(() =>
        this.action$.pipe(
            ofType(updatePartnerPaymentAction),
            switchMap(action => this.paymentService.updatePartnerPayment(action)
                .pipe(
                    concatMap((partnerPayment: PartnerPayment) => [
                        updatePartnerPaymentSuccessAction(partnerPayment)]),
                    withLatestFrom(this.store.pipe(select(selectPartnerPayment))),
                    concatMap(([action, partnerPayment]: [TypedAction<any>, PartnerPayment]) => [
                        findPartnerPaymentByReferenceNoAction({referenceNo: partnerPayment.referenceNo})
                    ]),
                    catchError(err => [toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })]
                    )
                )
            ),
        ));


    countPartnerPaymentTask = createEffect(() => this.action$.pipe(
        ofType(countPartnerPaymentTaskAction),
        switchMap(action =>
            this.paymentService.countPartnerPaymentTask()
                .pipe(
                    map(result => countPartnerPaymentTaskSuccessAction(result)),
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


    // withdrawals
    findPartnerPaymentWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPartnerPaymentWithdrawalsAction),
            switchMap(payment => this.paymentService.findPartnerPaymentWithdrawals(payment)
                .pipe(
                    map((result) => findPartnerPaymentWithdrawalsSuccessAction({withdrawals: result})),
                    catchError(error => of(findPartnerPaymentWithdrawalsErrorAction(error))))),
        ));


    // transactions
    findPaymentTransactions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPaymentTransactionsAction),
            switchMap(payment => this.paymentService.findPaymentTransactions(payment)
                .pipe(
                    map((result) => findPaymentTransactionsSuccessAction({transactions: result})),
                    catchError(error => of(findPaymentTransactionsErrorAction(error))))),
        ));


    addPaymentTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(addPaymentTransactionAction),
            switchMap(action => this.paymentService.addPaymentTransaction(action.payment, action.transaction)
                .pipe(
                    map(success => addPaymentTransactionSuccessAction(success)),
                    catchError(error => of(addPaymentTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPayment))),
            concatMap(([action, payment]: [TypedAction<any>, Payment]) => [
                findReferralPaymentByReferenceNoAction({referenceNo: payment.referenceNo})
            ])
        ));

    updatePaymentTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(updatePaymentTransactionAction),
            switchMap(action => this.paymentService.updatePaymentTransaction(action.payment, action.transaction)
                .pipe(
                    map(success => updatePaymentTransactionSuccessAction(success)),
                    catchError(error => of(updatePaymentTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPayment))),
            concatMap(([action, payment]: [TypedAction<any>, Payment]) => [
                findReferralPaymentByReferenceNoAction({referenceNo: payment.referenceNo})
            ])
        ));

    deletePaymentTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(deletePaymentTransactionAction),
            switchMap(action => this.paymentService.deletePaymentTransaction(action.payment, action.transaction)
                .pipe(
                    map(success => deletePaymentTransactionSuccessAction(success)),
                    catchError(error => of(deletePaymentTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPayment))),
            concatMap(([action, payment]: [TypedAction<any>, Payment]) => [
                findReferralPaymentByReferenceNoAction({referenceNo: payment.referenceNo})
            ])
        ));

    // documents
    findPaymentDocuments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPaymentDocumentsAction),
            switchMap(payment =>
                this.paymentService.findPaymentDocuments(payment)
                    .pipe(
                        map(result => findPaymentDocumentsSuccessAction({documents: result})),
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


    // undisbursed kwds, atm101
    findUndisbursedKwdsWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findUndisbursedKwdsWithdrawalsAction),
            switchMap(action => this.withdrawalService.findUndisbursedKwdsWithdrawals(action.cappedAmount)
                .pipe(
                    map((result) => findUndisbursedKwdsWithdrawalsSuccessAction({withdrawals: result})),
                    catchError(error => of(findUndisbursedKwdsWithdrawalsErrorAction(error))))),
        ));

    findUndisbursedAtm101Withdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findUndisbursedAtm101WithdrawalsAction),
            switchMap(action => this.withdrawalService.findUndisbursedAtm101Withdrawals(action.cappedAmount)
                .pipe(
                    map((result) => findUndisbursedAtm101WithdrawalsSuccessAction({withdrawals: result})),
                    catchError(error => of(findUndisbursedAtm101WithdrawalsErrorAction(error))))),
        ));


}
