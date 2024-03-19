import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {DepositService} from '@app/services/deposit.service';
import {ContributionVerification} from '@app/shared/models/contribution-verification.model';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {
    selectContributionVerification
} from "@app/deposit/contribution-verifications/store/contribution-verification.selector";
import {
    addContributionVerificationTransactionAction,
    addContributionVerificationTransactionErrorAction,
    addContributionVerificationTransactionSuccessAction,
    claimContributionVerificationTaskAction,
    claimContributionVerificationTaskSuccessAction,
    completeContributionVerificationTaskAction,
    completeContributionVerificationTaskSuccessAction,
    countAssignedContributionVerificationAction,
    countAssignedContributionVerificationSuccessAction,
    countPooledContributionVerificationAction,
    countPooledContributionVerificationSuccessAction,
    deleteContributionVerificationTransactionAction,
    deleteContributionVerificationTransactionErrorAction,
    deleteContributionVerificationTransactionSuccessAction,
    findAssignedContributionVerificationsAction,
    findAssignedContributionVerificationsSuccessAction,
    findContributionVerificationByReferenceNoAction,
    findContributionVerificationByReferenceNoErrorAction,
    findContributionVerificationByReferenceNoSuccessAction,
    findContributionVerificationRecordByRecordIdAction,
    findContributionVerificationRecordByRecordIdSuccessAction,
    findContributionVerificationTaskByTaskIdAction,
    findContributionVerificationTaskByTaskIdSuccessAction,
    findContributionVerificationTransactionsAction,
    findContributionVerificationTransactionsErrorAction,
    findContributionVerificationTransactionsSuccessAction,
    findPagedContributionVerificationsAction,
    findPagedContributionVerificationsSuccessAction,
    findPooledContributionVerificationsAction,
    findPooledContributionVerificationsSuccessAction,
    findRecordContributionVerificationsAction,
    findRecordContributionVerificationsSuccessAction,
    linkContributionVerificationAction,
    linkContributionVerificationErrorAction,
    linkContributionVerificationSuccessAction,
    postContributionVerificationAction,
    postContributionVerificationErrorAction,
    postContributionVerificationSuccessAction,
    recalculateContributionVerificationAction,
    recalculateContributionVerificationErrorAction,
    recalculateContributionVerificationSuccessAction,
    releaseContributionVerificationTaskAction,
    releaseContributionVerificationTaskSuccessAction,
    removeContributionVerificationTaskAction,
    removeContributionVerificationTaskSuccessAction,
    startContributionVerificationTaskAction,
    startContributionVerificationTaskSuccessAction,
    unlinkContributionVerificationAction,
    unlinkContributionVerificationErrorAction,
    unlinkContributionVerificationSuccessAction,
    updateContributionVerificationAction,
    updateContributionVerificationSuccessAction,
    updateContributionVerificationTransactionAction,
    updateContributionVerificationTransactionErrorAction,
    updateContributionVerificationTransactionSuccessAction
} from "@app/deposit/contribution-verifications/store/contribution-verification.action";

@Injectable()
export class ContributionVerificationEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private depositService: DepositService) {
    }

    findContributionVerificationByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionVerificationByReferenceNoAction),
            switchMap(action => this.depositService.findContributionVerificationByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findContributionVerificationByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findContributionVerificationByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedContributionVerificationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedContributionVerificationsAction),
            switchMap(action => this.depositService.findAssignedContributionVerifications(action.filter, action.page)
                .pipe(
                    map(result => findAssignedContributionVerificationsSuccessAction(result)),
                    catchError(err => of(
                        findContributionVerificationByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledContributionVerificationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledContributionVerificationsAction),
            switchMap(action => this.depositService.findPooledContributionVerifications(action.filter, action.page)
                .pipe(
                    map(result => findPooledContributionVerificationsSuccessAction(result)),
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

    findContributionVerificationTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionVerificationTaskByTaskIdAction),
            switchMap(action => this.depositService.findContributionVerificationTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findContributionVerificationTaskByTaskIdSuccessAction(task)),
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

    findContributionVerificationRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionVerificationRecordByRecordIdAction),
            switchMap(action =>
                this.depositService.findContributionVerificationRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findContributionVerificationRecordByRecordIdSuccessAction(record)),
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

    findRecordContributionVerifications$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordContributionVerificationsAction),
            switchMap(action =>
                this.depositService.findRecordContributionVerifications(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordContributionVerificationsSuccessAction(result)),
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

    findPagedContributionVerifications$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributionVerificationsAction),
            switchMap(action =>
                this.depositService.findPagedContributionVerifications(action.filter, action.page)
                    .pipe(
                        map(result => findPagedContributionVerificationsSuccessAction(result)),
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


    startContributionVerificationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startContributionVerificationTaskAction),
            switchMap(starter => this.depositService.startContributionVerificationTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['deposit/contribution-verifications/workflow/task', success.result]);
                        // this.router.navigate(['deposit/contribution-verifications/inbox/assigned', success.result]);
                        return startContributionVerificationTaskSuccessAction(success);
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


    completeContributionVerificationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeContributionVerificationTaskAction),
            switchMap(action => this.depositService.completeContributionVerificationTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['deposit/contribution-verifications/inbox/assigned']);
                        return completeContributionVerificationTaskSuccessAction(success);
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


    claimContributionVerificationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimContributionVerificationTaskAction),
            switchMap(action =>
                this.depositService.claimContributionVerificationTask(action.taskIds)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['deposit/contribution-verification-tasks/assigned']);
                            return claimContributionVerificationTaskSuccessAction(success);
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

    releaseContributionVerificationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseContributionVerificationTaskAction),
            switchMap(action =>
                this.depositService.releaseContributionVerificationTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['deposit/contribution-verification-tasks/assigned']);
                            return releaseContributionVerificationTaskSuccessAction(success);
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


    removeContributionVerificationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeContributionVerificationTaskAction),
            switchMap(action => this.depositService.removeContributionVerificationTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['deposit/contribution-verification-tasks/assigned']);
                        return removeContributionVerificationTaskSuccessAction(success);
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


    updateContributionVerification$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributionVerificationAction),
            switchMap(action => this.depositService.updateContributionVerification(action)
                .pipe(
                    concatMap((verification: ContributionVerification) => [
                        updateContributionVerificationSuccessAction(verification)]),
                    withLatestFrom(this.store.pipe(select(selectContributionVerification))),
                    concatMap(([action, verification]: [TypedAction<any>, ContributionVerification]) => [
                        findContributionVerificationByReferenceNoAction({referenceNo: verification.referenceNo})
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


    countAssignedContributionVerificationTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedContributionVerificationAction),
        switchMap(action =>
            this.depositService.countAssignedContributionVerificationTask()
                .pipe(
                    map(result => countAssignedContributionVerificationSuccessAction({count: result})),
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

    countPooledContributionVerificationTask = createEffect(() => this.action$.pipe(
        ofType(countPooledContributionVerificationAction),
        switchMap(() =>
            this.depositService.countPooledContributionVerificationTask()
                .pipe(
                    map(result => countPooledContributionVerificationSuccessAction({count: result})),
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


    // related
    // transactions

    findContributionVerificationTransactions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionVerificationTransactionsAction),
            switchMap(verification => this.depositService.findContributionVerificationTransactions(verification)
                .pipe(
                    map((result) => findContributionVerificationTransactionsSuccessAction({transactions: result})),
                    catchError(error => of(findContributionVerificationTransactionsErrorAction(error))))),
        ));


    addContributionVerificationTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributionVerificationTransactionAction),
            switchMap(action => this.depositService.addContributionVerificationTransaction(action.verification, action.transaction)
                .pipe(
                    map(success => addContributionVerificationTransactionSuccessAction(success)),
                    catchError(error => of(addContributionVerificationTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionVerification))),
            concatMap(([action, verification]: [TypedAction<any>, ContributionVerification]) => [
                findContributionVerificationByReferenceNoAction({referenceNo: verification.referenceNo})
            ])
        ));

    updateContributionVerificationTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributionVerificationTransactionAction),
            switchMap(action => this.depositService.updateContributionVerificationTransaction(action.verification, action.transaction)
                .pipe(
                    map(success => updateContributionVerificationTransactionSuccessAction(success)),
                    catchError(error => of(updateContributionVerificationTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionVerification))),
            concatMap(([action, verification]: [TypedAction<any>, ContributionVerification]) => [
                findContributionVerificationByReferenceNoAction({referenceNo: verification.referenceNo})
            ])
        ));

    deleteContributionVerificationTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributionVerificationTransactionAction),
            switchMap(action => this.depositService.deleteContributionVerificationTransaction(action.verification, action.transaction)
                .pipe(
                    map(success => deleteContributionVerificationTransactionSuccessAction(success)),
                    catchError(error => of(deleteContributionVerificationTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionVerification))),
            concatMap(([action, verification]: [TypedAction<any>, ContributionVerification]) => [
                findContributionVerificationByReferenceNoAction({referenceNo: verification.referenceNo})
            ])
        ));


    // testing

    linkContributionVerification$ = createEffect(() =>
        this.action$.pipe(
            ofType(linkContributionVerificationAction),
            switchMap(verification => this.depositService.linkContributionVerification(verification)
                .pipe(
                    map(success => linkContributionVerificationSuccessAction(success)),
                    catchError(error => of(linkContributionVerificationErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionVerification))),
            concatMap(([action, verification]: [TypedAction<any>, ContributionVerification]) => [
                findContributionVerificationByReferenceNoAction({referenceNo: verification.referenceNo})
            ])
        ));

    unlinkContributionVerification$ = createEffect(() =>
        this.action$.pipe(
            ofType(unlinkContributionVerificationAction),
            switchMap(verification => this.depositService.unlinkContributionVerification(verification)
                .pipe(
                    map(success => unlinkContributionVerificationSuccessAction(success)),
                    catchError(error => of(unlinkContributionVerificationErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionVerification))),
            concatMap(([action, verification]: [TypedAction<any>, ContributionVerification]) => [
                findContributionVerificationByReferenceNoAction({referenceNo: verification.referenceNo})
            ])
        ));

    recalculateContributionVerification$ = createEffect(() =>
        this.action$.pipe(
            ofType(recalculateContributionVerificationAction),
            switchMap(verification => this.depositService.recalculateContributionVerification(verification)
                .pipe(
                    map(success => recalculateContributionVerificationSuccessAction(success)),
                    catchError(error => of(recalculateContributionVerificationErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionVerification))),
            concatMap(([action, verification]: [TypedAction<any>, ContributionVerification]) => [
                findContributionVerificationByReferenceNoAction({referenceNo: verification.referenceNo})
            ])
        ));

    postContributionVerification$ = createEffect(() =>
        this.action$.pipe(
            ofType(postContributionVerificationAction),
            switchMap(verification => this.depositService.postContributionVerification(verification)
                .pipe(
                    map(success => postContributionVerificationSuccessAction(success)),
                    catchError(error => of(postContributionVerificationErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionVerification))),
            concatMap(([action, verification]: [TypedAction<any>, ContributionVerification]) => [
                findContributionVerificationByReferenceNoAction({referenceNo: verification.referenceNo})
            ])
        ));

}

