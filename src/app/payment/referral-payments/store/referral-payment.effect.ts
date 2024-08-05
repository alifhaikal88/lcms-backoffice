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
    addPaymentTransactionAction,
    addPaymentTransactionErrorAction,
    addPaymentTransactionSuccessAction,
    addReferralPaymentRecipientAction,
    addReferralPaymentRecipientEntryAction,
    addReferralPaymentRecipientEntryErrorAction,
    addReferralPaymentRecipientEntrySuccessAction,
    addReferralPaymentRecipientErrorAction,
    addReferralPaymentRecipientSuccessAction,
    claimReferralPaymentTaskAction,
    claimReferralPaymentTaskSuccessAction,
    completeReferralPaymentTaskAction,
    completeReferralPaymentTaskSuccessAction,
    countReferralPaymentTaskAction,
    countReferralPaymentTaskSuccessAction,
    deletePaymentTransactionAction,
    deletePaymentTransactionErrorAction,
    deletePaymentTransactionSuccessAction,
    deleteReferralPaymentRecipientAction,
    deleteReferralPaymentRecipientEntryAction,
    deleteReferralPaymentRecipientEntryErrorAction,
    deleteReferralPaymentRecipientEntrySuccessAction,
    deleteReferralPaymentRecipientErrorAction,
    deleteReferralPaymentRecipientSuccessAction,
    findArchivedReferralPaymentsAction,
    findArchivedReferralPaymentsSuccessAction,
    findAssignedReferralPaymentsAction,
    findAssignedReferralPaymentsSuccessAction,
    findPagedReferralPaymentsAction,
    findPagedReferralPaymentsSuccessAction,
    findPaymentDocumentsAction,
    findPaymentDocumentsSuccessAction,
    findPaymentTransactionsAction,
    findPaymentTransactionsErrorAction,
    findPaymentTransactionsSuccessAction,
    findPooledReferralPaymentsAction,
    findPooledReferralPaymentsSuccessAction,
    findReferralPaymentByReferenceNoAction,
    findReferralPaymentByReferenceNoErrorAction,
    findReferralPaymentByReferenceNoSuccessAction,
    findReferralPaymentRecipientEntryEntriesAction,
    findReferralPaymentRecipientEntryEntriesSuccessAction,
    findReferralPaymentRecipientsAction,
    findReferralPaymentRecipientsErrorAction,
    findReferralPaymentRecipientsSuccessAction,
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
    updatePaymentTransactionAction,
    updatePaymentTransactionErrorAction,
    updatePaymentTransactionSuccessAction,
    updateReferralPaymentAction,
    updateReferralPaymentRecipientAction,
    updateReferralPaymentRecipientErrorAction,
    updateReferralPaymentRecipientSuccessAction,
    updateReferralPaymentSuccessAction,
} from '@app/payment/referral-payments/store/referral-payment.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {
    selectReferralPayment,
    selectReferralPaymentTask
} from "@app/payment/referral-payments/store/referral-payment.selector";
import {ReferralPayment, ReferralPaymentTaskSummary} from "@app/shared/models/referral-payment.model";
import {Payment} from "@app/shared/models/payment.model";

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
            switchMap(action => this.paymentService.findAssignedReferralPayments(action.filter, action.limit, action.page)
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
            switchMap(action => this.paymentService.findPooledReferralPayments(action.filter, action.limit, action.page)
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

    findArchivedReferralPayments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findArchivedReferralPaymentsAction),
            switchMap(action =>
                this.paymentService.findArchivedReferralPayments(
                    action.filter,
                    action.fromDate,
                    action.toDate,
                    action.flowState,
                    action.limit,
                    action.page
                ).pipe(
                    map(result => findArchivedReferralPaymentsSuccessAction(result)),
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

    findPagedReferralPayments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedReferralPaymentsAction),
            switchMap(action =>
                this.paymentService.findPagedReferralPayments(action.filter, action.limit, action.page)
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
                        this.router.navigate(['payment/referral-payments/workflow/task', success.result]);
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
                        this.router.navigate(['payment/referral-payments/inbox/assigned']);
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
                            this.router.navigate(['payment/referral-payments/inbox/assigned']);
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
                            this.router.navigate(['payment/referral-payment-tasks/inbox/assigned']);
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
                        this.router.navigate(['payment/referral-payment-tasks/inbox/assigned']);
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
                    concatMap((payment: ReferralPayment) => [
                        updateReferralPaymentSuccessAction(payment)]),
                    withLatestFrom(this.store.pipe(select(selectReferralPayment))),
                    concatMap(([action, payment]: [TypedAction<any>, ReferralPayment]) => [
                        findReferralPaymentByReferenceNoAction({referenceNo: payment.referenceNo})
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

    countReferralPaymentTask = createEffect(() => this.action$.pipe(
            ofType(countReferralPaymentTaskAction),
            switchMap(action =>
                this.paymentService.countReferralPaymentTask()
                    .pipe(
                        map(result => countReferralPaymentTaskSuccessAction(result)),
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
        )
    );


    // related
    // recipients

    findReferralPaymentRecipients$ = createEffect(() =>
        this.action$.pipe(
            ofType(findReferralPaymentRecipientsAction),
            switchMap(payment => this.paymentService.findReferralPaymentRecipients(payment)
                .pipe(
                    map((result) => findReferralPaymentRecipientsSuccessAction({recipients: result})),
                    catchError(error => of(findReferralPaymentRecipientsErrorAction(error))))),
        ));


    addReferralPaymentRecipient$ = createEffect(() =>
        this.action$.pipe(
            ofType(addReferralPaymentRecipientAction),
            switchMap(action => this.paymentService.addReferralPaymentRecipient(action.payment, action.recipient)
                .pipe(
                    map(success => addReferralPaymentRecipientSuccessAction(success)),
                    catchError(error => of(addReferralPaymentRecipientErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPaymentTask))),
            concatMap(([action, task]: [TypedAction<any>, ReferralPaymentTaskSummary]) => [
                findReferralPaymentRecipientsAction(task.document)
            ])
        ));

    updateReferralPaymentRecipient$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateReferralPaymentRecipientAction),
            switchMap(action => this.paymentService.updateReferralPaymentRecipient(action.payment, action.recipient)
                .pipe(
                    map(success => updateReferralPaymentRecipientSuccessAction(success)),
                    catchError(error => of(updateReferralPaymentRecipientErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPaymentTask))),
            concatMap(([action, task]: [TypedAction<any>, ReferralPaymentTaskSummary]) => [
                findReferralPaymentRecipientsAction(task.document)
            ])
        ));

    deleteReferralPaymentRecipient$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteReferralPaymentRecipientAction),
            switchMap(action => this.paymentService.deleteReferralPaymentRecipient(action.payment, action.recipient)
                .pipe(
                    map(success => deleteReferralPaymentRecipientSuccessAction(success)),
                    catchError(error => of(deleteReferralPaymentRecipientErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPaymentTask))),
            concatMap(([action, task]: [TypedAction<any>, ReferralPaymentTaskSummary]) => [
                findReferralPaymentRecipientsAction(task.document)
            ])
        ));

    findReferralPaymentRecipientEntries$ = createEffect(() =>
        this.action$.pipe(
            ofType(findReferralPaymentRecipientEntryEntriesAction),
            switchMap(action => this.paymentService.findReferralPaymentRecipientEntries(action.payment, action.recipient)
                .pipe(
                    map((result) => findReferralPaymentRecipientEntryEntriesSuccessAction({entries: result})),
                    catchError(error => of(findReferralPaymentRecipientsErrorAction(error))))),
        ));


    addReferralPaymentRecipientEntry$ = createEffect(() =>
        this.action$.pipe(
            ofType(addReferralPaymentRecipientEntryAction),
            switchMap(action => this.paymentService.addReferralPaymentRecipientEntry(action.payment, action.recipient, action.entry)
                .pipe(
                    map(success => addReferralPaymentRecipientEntrySuccessAction(success)),
                    catchError(error => of(addReferralPaymentRecipientEntryErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPayment))),
            concatMap(([, payment]: [TypedAction<any>, ReferralPayment]) => [
                findReferralPaymentRecipientsAction(payment)
            ])
        ));

    deleteReferralPaymentRecipientEntry$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteReferralPaymentRecipientEntryAction),
            switchMap(action => this.paymentService.deleteReferralPaymentRecipientEntry(action.payment, action.recipient, action.entry)
                .pipe(
                    map(success => deleteReferralPaymentRecipientEntrySuccessAction(success)),
                    catchError(error => of(deleteReferralPaymentRecipientEntryErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferralPayment))),
            concatMap(([action, payment]: [TypedAction<any>, ReferralPayment]) => [
                findReferralPaymentRecipientsAction(payment)
            ])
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
            withLatestFrom(this.store.pipe(select(selectReferralPaymentTask))),
            concatMap(([action, task]: [TypedAction<any>, ReferralPaymentTaskSummary]) => [
                findPaymentTransactionsAction(task.document)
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
}
