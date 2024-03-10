import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {PaymentService} from '@app/services/payment.service';
import {Referral} from '@app/shared/models/referral.model';
import {selectReferral} from '@app/payment/referrals/store/referral.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/state/toast.action';
import {
    addReferralRecipientAction,
    addReferralRecipientErrorAction,
    addReferralRecipientSuccessAction,
    addReferralRecipientTransactionAction,
    addReferralRecipientTransactionErrorAction,
    addReferralRecipientTransactionSuccessAction,
    claimReferralTaskAction,
    claimReferralTaskSuccessAction,
    completeReferralTaskAction,
    completeReferralTaskSuccessAction,
    countAssignedReferralAction,
    countAssignedReferralSuccessAction,
    countPooledReferralAction,
    countPooledReferralSuccessAction,
    deleteReferralRecipientAction,
    deleteReferralRecipientErrorAction,
    deleteReferralRecipientSuccessAction,
    deleteReferralRecipientTransactionAction,
    deleteReferralRecipientTransactionErrorAction,
    deleteReferralRecipientTransactionSuccessAction,
    findAssignedReferralsAction,
    findAssignedReferralsSuccessAction,
    findReferralByReferenceNoAction,
    findReferralByReferenceNoErrorAction,
    findReferralByReferenceNoSuccessAction,
    findReferralRecordByRecordIdAction,
    findReferralRecordByRecordIdSuccessAction,
    findReferralTaskByTaskIdAction,
    findReferralTaskByTaskIdSuccessAction,
    findReferralRecipientTransactionsAction,
    findReferralRecipientTransactionsErrorAction,
    findReferralRecipientTransactionsSuccessAction,
    findPagedReferralsAction,
    findPagedReferralsSuccessAction,
    findPooledReferralsAction,
    findPooledReferralsSuccessAction,
    findRecordReferralsAction,
    findRecordReferralsSuccessAction,
    releaseReferralTaskAction,
    releaseReferralTaskSuccessAction,
    removeReferralTaskAction,
    removeReferralTaskSuccessAction,
    startReferralTaskAction,
    startReferralTaskSuccessAction,
    updateReferralAction,
    updateReferralRecipientAction,
    updateReferralRecipientErrorAction,
    updateReferralRecipientSuccessAction,
    updateReferralSuccessAction,
    updateReferralRecipientTransactionAction,
    updateReferralRecipientTransactionErrorAction,
    updateReferralRecipientTransactionSuccessAction,
    findReferralRecipientsAction,
    findReferralRecipientsSuccessAction,
    findReferralRecipientsErrorAction,
} from '@app/payment/referrals/store/referral.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class ReferralEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private paymentService: PaymentService) {
    }

    findReferralByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findReferralByReferenceNoAction),
            switchMap(action => this.paymentService.findReferralByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findReferralByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findReferralByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedReferralTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedReferralsAction),
            switchMap(action => this.paymentService.findAssignedReferrals(action.filter, action.page)
                .pipe(
                    map(result => findAssignedReferralsSuccessAction(result)),
                    catchError(err => of(
                        findReferralByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledReferralTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledReferralsAction),
            switchMap(action => this.paymentService.findPooledReferrals(action.filter, action.page)
                .pipe(
                    map(result => findPooledReferralsSuccessAction(result)),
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

    findReferralTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findReferralTaskByTaskIdAction),
            switchMap(action => this.paymentService.findReferralTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findReferralTaskByTaskIdSuccessAction(task)),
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

    findReferralRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findReferralRecordByRecordIdAction),
            switchMap(action =>
                this.paymentService.findReferralRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findReferralRecordByRecordIdSuccessAction(record)),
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

    findRecordReferrals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordReferralsAction),
            switchMap(action =>
                this.paymentService.findRecordReferrals(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordReferralsSuccessAction(result)),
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

    findPagedReferrals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedReferralsAction),
            switchMap(action =>
                this.paymentService.findPagedReferrals(action.filter, action.page)
                    .pipe(
                        map(result => findPagedReferralsSuccessAction(result)),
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


    startReferralTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startReferralTaskAction),
            switchMap(starter => this.paymentService.startReferralTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['payment/referrals/workflow/task', success.result]);
                        return startReferralTaskSuccessAction(success);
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


    completeReferralTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeReferralTaskAction),
            switchMap(action => this.paymentService.completeReferralTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['payment/referrals/inbox/assigned']);
                        return completeReferralTaskSuccessAction(success);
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


    claimReferralTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimReferralTaskAction),
            switchMap(action =>
                this.paymentService.claimReferralTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['payment/referrals/inbox/assigned']);
                            return claimReferralTaskSuccessAction(success);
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

    releaseReferralTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseReferralTaskAction),
            switchMap(action =>
                this.paymentService.releaseReferralTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['payment/referral-tasks/assigned']);
                            return releaseReferralTaskSuccessAction(success);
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


    removeReferralTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeReferralTaskAction),
            switchMap(action => this.paymentService.removeReferralTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['payment/referral-tasks/assigned']);
                        return removeReferralTaskSuccessAction(success);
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


    updateReferral$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateReferralAction),
            switchMap(action => this.paymentService.updateReferral(action)
                .pipe(
                    concatMap((referral: Referral) => [
                        updateReferralSuccessAction(referral)]),
                    withLatestFrom(this.store.pipe(select(selectReferral))),
                    concatMap(([action, referral]: [TypedAction<any>, Referral]) => [
                        findReferralByReferenceNoAction({referenceNo: referral.referenceNo})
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


    countAssignedReferralTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedReferralAction),
        switchMap(action =>
            this.paymentService.countAssignedReferralTask()
                .pipe(
                    map(result => countAssignedReferralSuccessAction({count: result})),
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

    countPooledReferralTask = createEffect(() => this.action$.pipe(
        ofType(countPooledReferralAction),
        switchMap(() =>
            this.paymentService.countPooledReferralTask()
                .pipe(
                    map(result => countPooledReferralSuccessAction({count: result})),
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

    findReferralRecipients$ = createEffect(() =>
        this.action$.pipe(
            ofType(findReferralRecipientsAction),
            switchMap(referral => this.paymentService.findReferralRecipients(referral)
                .pipe(
                    map((result) => findReferralRecipientsSuccessAction({recipients: result})),
                    catchError(error => of(findReferralRecipientsErrorAction(error))))),
        ));


    addReferralRecipient$ = createEffect(() =>
        this.action$.pipe(
            ofType(addReferralRecipientAction),
            switchMap(action => this.paymentService.addReferralRecipient(action.referral, action.recipient)
                .pipe(
                    map(success => addReferralRecipientSuccessAction(success)),
                    catchError(error => of(addReferralRecipientErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferral))),
            concatMap(([, referral]: [TypedAction<any>, Referral]) => [
                findReferralByReferenceNoAction({referenceNo: referral.referenceNo})
            ])
        ));

    updateReferralRecipient$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateReferralRecipientAction),
            switchMap(action => this.paymentService.updateReferralRecipient(action.referral, action.recipient)
                .pipe(
                    map(success => updateReferralRecipientSuccessAction(success)),
                    catchError(error => of(updateReferralRecipientErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferral))),
            concatMap(([, referral]: [TypedAction<any>, Referral]) => [
                findReferralByReferenceNoAction({referenceNo: referral.referenceNo})
            ])
        ));

    deleteReferralRecipient$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteReferralRecipientAction),
            switchMap(action => this.paymentService.deleteReferralRecipient(action.referral, action.recipient)
                .pipe(
                    map(success => deleteReferralRecipientSuccessAction(success)),
                    catchError(error => of(deleteReferralRecipientErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferral))),
            concatMap(([action, referral]: [TypedAction<any>, Referral]) => [
                findReferralByReferenceNoAction({referenceNo: referral.referenceNo})
            ])
        ));

    // transactions
    findReferralRecipientTransactions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findReferralRecipientTransactionsAction),
            switchMap(action => this.paymentService.findReferralRecipientTransactions(action.referral, action.recipient)
                .pipe(
                    map((result) => findReferralRecipientTransactionsSuccessAction({transactions: result})),
                    catchError(error => of(findReferralRecipientTransactionsErrorAction(error))))),
        ));


    addReferralRecipientTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(addReferralRecipientTransactionAction),
            switchMap(action => this.paymentService.addReferralRecipientTransaction(action.referral, action.recipient, action.transaction)
                .pipe(
                    map(success => addReferralRecipientTransactionSuccessAction(success)),
                    catchError(error => of(addReferralRecipientTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferral))),
            concatMap(([action, referral]: [TypedAction<any>, Referral]) => [
                findReferralByReferenceNoAction({referenceNo: referral.referenceNo})
            ])
        ));

    updateReferralRecipientTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateReferralRecipientTransactionAction),
            switchMap(action => this.paymentService.updateReferralRecipientTransaction(action.referral, action.recipient, action.transaction)
                .pipe(
                    map(success => updateReferralRecipientTransactionSuccessAction(success)),
                    catchError(error => of(updateReferralRecipientTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferral))),
            concatMap(([action, referral]: [TypedAction<any>, Referral]) => [
                findReferralByReferenceNoAction({referenceNo: referral.referenceNo})
            ])
        ));

    deleteReferralRecipientTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteReferralRecipientTransactionAction),
            switchMap(action => this.paymentService.deleteReferralRecipientTransaction(action.referral, action.recipient, action.transaction)
                .pipe(
                    map(success => deleteReferralRecipientTransactionSuccessAction(success)),
                    catchError(error => of(deleteReferralRecipientTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectReferral))),
            concatMap(([action, referral]: [TypedAction<any>, Referral]) => [
                findReferralByReferenceNoAction({referenceNo: referral.referenceNo})
            ])
        ));
}
