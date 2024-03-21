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
    addReferralPaymentRecipientAction,
    addReferralPaymentRecipientErrorAction,
    addReferralPaymentRecipientSuccessAction,
    addReferralPaymentRecipientTransactionAction,
    addReferralPaymentRecipientTransactionErrorAction,
    addReferralPaymentRecipientTransactionSuccessAction,
    claimReferralPaymentTaskAction,
    claimReferralPaymentTaskSuccessAction,
    completeReferralPaymentTaskAction,
    completeReferralPaymentTaskSuccessAction,
    countAssignedReferralPaymentAction,
    countAssignedReferralPaymentSuccessAction,
    countPooledReferralPaymentAction,
    countPooledReferralPaymentSuccessAction,
    deleteReferralPaymentRecipientAction,
    deleteReferralPaymentRecipientErrorAction,
    deleteReferralPaymentRecipientSuccessAction,
    deleteReferralPaymentRecipientTransactionAction,
    deleteReferralPaymentRecipientTransactionErrorAction,
    deleteReferralPaymentRecipientTransactionSuccessAction,
    findAssignedReferralPaymentsAction,
    findAssignedReferralPaymentsSuccessAction,
    findPagedReferralPaymentsAction,
    findPagedReferralPaymentsSuccessAction,
    findPooledReferralPaymentsAction,
    findPooledReferralPaymentsSuccessAction,
    findRecordReferralPaymentsAction,
    findRecordReferralPaymentsSuccessAction,
    findReferralPaymentByReferenceNoAction,
    findReferralPaymentByReferenceNoErrorAction,
    findReferralPaymentByReferenceNoSuccessAction,
    findReferralPaymentRecipientsAction,
    findReferralPaymentRecipientsErrorAction,
    findReferralPaymentRecipientsSuccessAction,
    findReferralPaymentRecipientTransactionsAction,
    findReferralPaymentRecipientTransactionsErrorAction,
    findReferralPaymentRecipientTransactionsSuccessAction,
    findReferralPaymentRecordByRecordIdAction,
    findReferralPaymentRecordByRecordIdSuccessAction,
    findReferralPaymentTaskByTaskIdAction,
    findReferralPaymentTaskByTaskIdSuccessAction,
    releaseReferralPaymentTaskAction,
    releaseReferralPaymentTaskSuccessAction,
    removeReferralPaymentTaskAction,
    removeReferralPaymentTaskSuccessAction,
    startReferralPaymentTaskAction,
    startReferralPaymentTaskSuccessAction,
    updateReferralPaymentAction,
    updateReferralPaymentRecipientAction,
    updateReferralPaymentRecipientErrorAction,
    updateReferralPaymentRecipientSuccessAction,
    updateReferralPaymentRecipientTransactionAction,
    updateReferralPaymentRecipientTransactionErrorAction,
    updateReferralPaymentRecipientTransactionSuccessAction,
    updateReferralPaymentSuccessAction,
} from '@app/payment/referral-payments/store/referral-payment.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {selectReferralPayment} from "@app/payment/referral-payments/store/referral-payment.selector";
import {ReferralPayment} from "@app/shared/models/referral-payment.model";

@Injectable()
export class ReferralPaymentEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private paymentService: PaymentService) {
    }

    findReferralPaymentByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findReferralPaymentByReferenceNoAction),
            switchMap(action => this.paymentService.findReferralPaymentByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findReferralPaymentByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findReferralPaymentByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedReferralPaymentTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedReferralPaymentsAction),
            switchMap(action => this.paymentService.findAssignedReferralPayments(action.filter, action.page)
                .pipe(
                    map(result => findAssignedReferralPaymentsSuccessAction(result)),
                    catchError(err => of(
                        findReferralPaymentByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledReferralPaymentTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledReferralPaymentsAction),
            switchMap(action => this.paymentService.findPooledReferralPayments(action.filter, action.page)
                .pipe(
                    map(result => findPooledReferralPaymentsSuccessAction(result)),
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

    findReferralPaymentTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findReferralPaymentTaskByTaskIdAction),
            switchMap(action => this.paymentService.findReferralPaymentTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findReferralPaymentTaskByTaskIdSuccessAction(task)),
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

    findReferralPaymentRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findReferralPaymentRecordByRecordIdAction),
            switchMap(action =>
                this.paymentService.findReferralPaymentRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findReferralPaymentRecordByRecordIdSuccessAction(record)),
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

    findRecordReferralPayments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordReferralPaymentsAction),
            switchMap(action =>
                this.paymentService.findRecordReferralPayments(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordReferralPaymentsSuccessAction(result)),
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

    findPagedReferralPayments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedReferralPaymentsAction),
            switchMap(action =>
                this.paymentService.findPagedReferralPayments(action.filter, action.page)
                    .pipe(
                        map(result => findPagedReferralPaymentsSuccessAction(result)),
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


    startReferralPaymentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startReferralPaymentTaskAction),
            switchMap(starter => this.paymentService.startReferralPaymentTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['payment/referralPayments/workflow/task', success.result]);
                        return startReferralPaymentTaskSuccessAction(success);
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


    completeReferralPaymentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeReferralPaymentTaskAction),
            switchMap(action => this.paymentService.completeReferralPaymentTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['payment/referralPayments/inbox/assigned']);
                        return completeReferralPaymentTaskSuccessAction(success);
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


    claimReferralPaymentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimReferralPaymentTaskAction),
            switchMap(action =>
                this.paymentService.claimReferralPaymentTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['payment/referralPayments/inbox/assigned']);
                            return claimReferralPaymentTaskSuccessAction(success);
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

    releaseReferralPaymentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseReferralPaymentTaskAction),
            switchMap(action =>
                this.paymentService.releaseReferralPaymentTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['payment/referralPayment-tasks/assigned']);
                            return releaseReferralPaymentTaskSuccessAction(success);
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


    removeReferralPaymentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeReferralPaymentTaskAction),
            switchMap(action => this.paymentService.removeReferralPaymentTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['payment/referralPayment-tasks/assigned']);
                        return removeReferralPaymentTaskSuccessAction(success);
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


    updateReferralPayment$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateReferralPaymentAction),
            switchMap(action => this.paymentService.updateReferralPayment(action)
                .pipe(
                    concatMap((referralPayment: ReferralPayment) => [
                        updateReferralPaymentSuccessAction(referralPayment)]),
                    withLatestFrom(this.store.pipe(select(selectReferralPayment))),
                    concatMap(([action, referralPayment]: [TypedAction<any>, ReferralPayment]) => [
                        findReferralPaymentByReferenceNoAction({referenceNo: referralPayment.referenceNo})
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


    countAssignedReferralPaymentTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedReferralPaymentAction),
        switchMap(action =>
            this.paymentService.countAssignedReferralPaymentTask()
                .pipe(
                    map(result => countAssignedReferralPaymentSuccessAction({count: result})),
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

    countPooledReferralPaymentTask = createEffect(() => this.action$.pipe(
        ofType(countPooledReferralPaymentAction),
        switchMap(() =>
            this.paymentService.countPooledReferralPaymentTask()
                .pipe(
                    map(result => countPooledReferralPaymentSuccessAction({count: result})),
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


    // recipients

    findReferralPaymentRecipients$ = createEffect(() =>
        this.action$.pipe(
            ofType(findReferralPaymentRecipientsAction),
            switchMap(referralPayment => this.paymentService.findReferralPaymentRecipients(referralPayment)
                .pipe(
                    map((result) => findReferralPaymentRecipientsSuccessAction({recipients: result})),
                    catchError(error => of(findReferralPaymentRecipientsErrorAction(error))))),
        ));


    addReferralPaymentRecipient$ = createEffect(() =>
        this.action$.pipe(
            ofType(addReferralPaymentRecipientAction),
            switchMap(action => this.paymentService.addReferralPaymentRecipient(action.referralPayment, action.recipient)
                .pipe(
                    map(success => addReferralPaymentRecipientSuccessAction(success)),
                    catchError(error => of(addReferralPaymentRecipientErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPayment))),
            concatMap(([, referralPayment]: [TypedAction<any>, ReferralPayment]) => [
                findReferralPaymentByReferenceNoAction({referenceNo: referralPayment.referenceNo})
            ])
        ));

    updateReferralPaymentRecipient$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateReferralPaymentRecipientAction),
            switchMap(action => this.paymentService.updateReferralPaymentRecipient(action.referralPayment, action.recipient)
                .pipe(
                    map(success => updateReferralPaymentRecipientSuccessAction(success)),
                    catchError(error => of(updateReferralPaymentRecipientErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPayment))),
            concatMap(([, referralPayment]: [TypedAction<any>, ReferralPayment]) => [
                findReferralPaymentByReferenceNoAction({referenceNo: referralPayment.referenceNo})
            ])
        ));

    deleteReferralPaymentRecipient$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteReferralPaymentRecipientAction),
            switchMap(action => this.paymentService.deleteReferralPaymentRecipient(action.referralPayment, action.recipient)
                .pipe(
                    map(success => deleteReferralPaymentRecipientSuccessAction(success)),
                    catchError(error => of(deleteReferralPaymentRecipientErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPayment))),
            concatMap(([action, referralPayment]: [TypedAction<any>, ReferralPayment]) => [
                findReferralPaymentByReferenceNoAction({referenceNo: referralPayment.referenceNo})
            ])
        ));

    // transactions
    findReferralPaymentRecipientTransactions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findReferralPaymentRecipientTransactionsAction),
            switchMap(action => this.paymentService.findReferralPaymentRecipientTransactions(action.referralPayment, action.recipient)
                .pipe(
                    map((result) => findReferralPaymentRecipientTransactionsSuccessAction({transactions: result})),
                    catchError(error => of(findReferralPaymentRecipientTransactionsErrorAction(error))))),
        ));


    addReferralPaymentRecipientTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(addReferralPaymentRecipientTransactionAction),
            switchMap(action => this.paymentService.addReferralPaymentRecipientTransaction(action.referralPayment, action.recipient, action.transaction)
                .pipe(
                    map(success => addReferralPaymentRecipientTransactionSuccessAction(success)),
                    catchError(error => of(addReferralPaymentRecipientTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPayment))),
            concatMap(([action, referralPayment]: [TypedAction<any>, ReferralPayment]) => [
                findReferralPaymentByReferenceNoAction({referenceNo: referralPayment.referenceNo})
            ])
        ));

    updateReferralPaymentRecipientTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateReferralPaymentRecipientTransactionAction),
            switchMap(action => this.paymentService.updateReferralPaymentRecipientTransaction(action.referralPayment, action.recipient, action.transaction)
                .pipe(
                    map(success => updateReferralPaymentRecipientTransactionSuccessAction(success)),
                    catchError(error => of(updateReferralPaymentRecipientTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPayment))),
            concatMap(([action, referralPayment]: [TypedAction<any>, ReferralPayment]) => [
                findReferralPaymentByReferenceNoAction({referenceNo: referralPayment.referenceNo})
            ])
        ));

    deleteReferralPaymentRecipientTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteReferralPaymentRecipientTransactionAction),
            switchMap(action => this.paymentService.deleteReferralPaymentRecipientTransaction(action.referralPayment, action.recipient, action.transaction)
                .pipe(
                    map(success => deleteReferralPaymentRecipientTransactionSuccessAction(success)),
                    catchError(error => of(deleteReferralPaymentRecipientTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPayment))),
            concatMap(([action, referralPayment]: [TypedAction<any>, ReferralPayment]) => [
                findReferralPaymentByReferenceNoAction({referenceNo: referralPayment.referenceNo})
            ])
        ));
}
