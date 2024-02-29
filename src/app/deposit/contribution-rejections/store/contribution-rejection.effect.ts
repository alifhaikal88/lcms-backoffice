import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {DepositService} from '@app/services/deposit.service';
import {ContributionRejection} from '@app/shared/models/contribution-rejection.model';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/state/toast.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {
    selectContributionRejection
} from "@app/deposit/contribution-rejections/store/contribution-rejection.selector";
import {
    addContributionRejectionTransactionAction,
    addContributionRejectionTransactionErrorAction,
    addContributionRejectionTransactionSuccessAction,
    claimContributionRejectionTaskAction,
    claimContributionRejectionTaskSuccessAction,
    completeContributionRejectionTaskAction,
    completeContributionRejectionTaskSuccessAction,
    countAssignedContributionRejectionAction,
    countAssignedContributionRejectionSuccessAction,
    countPooledContributionRejectionAction,
    countPooledContributionRejectionSuccessAction,
    deleteContributionRejectionTransactionAction,
    deleteContributionRejectionTransactionErrorAction,
    deleteContributionRejectionTransactionSuccessAction,
    findAssignedContributionRejectionsAction,
    findAssignedContributionRejectionsSuccessAction,
    findContributionRejectionByReferenceNoAction,
    findContributionRejectionByReferenceNoErrorAction,
    findContributionRejectionByReferenceNoSuccessAction,
    findContributionRejectionItemsAction, findContributionRejectionItemsErrorAction,
    findContributionRejectionItemsSuccessAction,
    findContributionRejectionRecordByRecordIdAction,
    findContributionRejectionRecordByRecordIdSuccessAction,
    findContributionRejectionTaskByTaskIdAction,
    findContributionRejectionTaskByTaskIdSuccessAction,
    findContributionRejectionTransactionsAction,
    findContributionRejectionTransactionsErrorAction,
    findContributionRejectionTransactionsSuccessAction,
    findPagedContributionRejectionsAction,
    findPagedContributionRejectionsSuccessAction,
    findPooledContributionRejectionsAction,
    findPooledContributionRejectionsSuccessAction,
    findRecordContributionRejectionsAction,
    findRecordContributionRejectionsSuccessAction,
    releaseContributionRejectionTaskAction,
    releaseContributionRejectionTaskSuccessAction,
    removeContributionRejectionTaskAction,
    removeContributionRejectionTaskSuccessAction,
    startContributionRejectionTaskAction,
    startContributionRejectionTaskSuccessAction,
    updateContributionRejectionAction,
    updateContributionRejectionSuccessAction,
    updateContributionRejectionTransactionAction,
    updateContributionRejectionTransactionErrorAction,
    updateContributionRejectionTransactionSuccessAction
} from "@app/deposit/contribution-rejections/store/contribution-rejection.action";

@Injectable()
export class ContributionRejectionEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private depositService: DepositService) {
    }

    findContributionRejectionByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionRejectionByReferenceNoAction),
            switchMap(action => this.depositService.findContributionRejectionByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findContributionRejectionByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findContributionRejectionByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedContributionRejectionTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedContributionRejectionsAction),
            switchMap(action => this.depositService.findAssignedContributionRejections(action.filter, action.page)
                .pipe(
                    map(result => findAssignedContributionRejectionsSuccessAction(result)),
                    catchError(err => of(
                        findContributionRejectionByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledContributionRejectionTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledContributionRejectionsAction),
            switchMap(action => this.depositService.findPooledContributionRejections(action.filter, action.page)
                .pipe(
                    map(result => findPooledContributionRejectionsSuccessAction(result)),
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

    findContributionRejectionTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionRejectionTaskByTaskIdAction),
            switchMap(action => this.depositService.findContributionRejectionTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findContributionRejectionTaskByTaskIdSuccessAction(task)),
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

    findContributionRejectionRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionRejectionRecordByRecordIdAction),
            switchMap(action =>
                this.depositService.findContributionRejectionRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findContributionRejectionRecordByRecordIdSuccessAction(record)),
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

    findRecordContributionRejections$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordContributionRejectionsAction),
            switchMap(action =>
                this.depositService.findRecordContributionRejections(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordContributionRejectionsSuccessAction(result)),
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

    findPagedContributionRejections$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributionRejectionsAction),
            switchMap(action =>
                this.depositService.findPagedContributionRejections(action.filter, action.page)
                    .pipe(
                        map(result => findPagedContributionRejectionsSuccessAction(result)),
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


    startContributionRejectionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startContributionRejectionTaskAction),
            switchMap(starter => this.depositService.startContributionRejectionTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['deposit/contribution-rejections/workflow/task', success.result]);
                        // this.router.navigate(['deposit/contribution-rejections/inbox/assigned', success.result]);
                        return startContributionRejectionTaskSuccessAction(success);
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


    completeContributionRejectionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeContributionRejectionTaskAction),
            switchMap(action => this.depositService.completeContributionRejectionTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['deposit/contribution-rejections/inbox/assigned']);
                        return completeContributionRejectionTaskSuccessAction(success);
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


    claimContributionRejectionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimContributionRejectionTaskAction),
            switchMap(action =>
                this.depositService.claimContributionRejectionTask(action.taskIds)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['deposit/contribution-rejection-tasks/assigned']);
                            return claimContributionRejectionTaskSuccessAction(success);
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

    releaseContributionRejectionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseContributionRejectionTaskAction),
            switchMap(action =>
                this.depositService.releaseContributionRejectionTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['deposit/contribution-rejection-tasks/assigned']);
                            return releaseContributionRejectionTaskSuccessAction(success);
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


    removeContributionRejectionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeContributionRejectionTaskAction),
            switchMap(action => this.depositService.removeContributionRejectionTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['deposit/contribution-rejection-tasks/assigned']);
                        return removeContributionRejectionTaskSuccessAction(success);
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


    updateContributionRejection$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributionRejectionAction),
            switchMap(action => this.depositService.updateContributionRejection(action)
                .pipe(
                    concatMap((rejection: ContributionRejection) => [
                        updateContributionRejectionSuccessAction(rejection)]),
                    withLatestFrom(this.store.pipe(select(selectContributionRejection))),
                    concatMap(([action, rejection]: [TypedAction<any>, ContributionRejection]) => [
                        findContributionRejectionByReferenceNoAction({referenceNo: rejection.referenceNo})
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


    countAssignedContributionRejectionTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedContributionRejectionAction),
        switchMap(action =>
            this.depositService.countAssignedContributionRejectionTask()
                .pipe(
                    map(result => countAssignedContributionRejectionSuccessAction({count: result})),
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

    countPooledContributionRejectionTask = createEffect(() => this.action$.pipe(
        ofType(countPooledContributionRejectionAction),
        switchMap(() =>
            this.depositService.countPooledContributionRejectionTask()
                .pipe(
                    map(result => countPooledContributionRejectionSuccessAction({count: result})),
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
    // items

    findContributionRejectionItems$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionRejectionItemsAction),
            switchMap(rejection => this.depositService.findContributionRejectionItems(rejection)
                .pipe(
                    map((result) => findContributionRejectionItemsSuccessAction({items: result})),
                    catchError(error => of(findContributionRejectionItemsErrorAction(error))))),
        ));


    // transactions

    findContributionRejectionTransactions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionRejectionTransactionsAction),
            switchMap(rejection => this.depositService.findContributionRejectionTransactions(rejection)
                .pipe(
                    map((result) => findContributionRejectionTransactionsSuccessAction({transactions: result})),
                    catchError(error => of(findContributionRejectionTransactionsErrorAction(error))))),
        ));


    addContributionRejectionTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributionRejectionTransactionAction),
            switchMap(action => this.depositService.addContributionRejectionTransaction(action.rejection, action.transaction)
                .pipe(
                    map(success => addContributionRejectionTransactionSuccessAction(success)),
                    catchError(error => of(addContributionRejectionTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionRejection))),
            concatMap(([action, rejection]: [TypedAction<any>, ContributionRejection]) => [
                findContributionRejectionByReferenceNoAction({referenceNo: rejection.referenceNo})
            ])
        ));

    updateContributionRejectionTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributionRejectionTransactionAction),
            switchMap(action => this.depositService.updateContributionRejectionTransaction(action.rejection, action.transaction)
                .pipe(
                    map(success => updateContributionRejectionTransactionSuccessAction(success)),
                    catchError(error => of(updateContributionRejectionTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionRejection))),
            concatMap(([action, rejection]: [TypedAction<any>, ContributionRejection]) => [
                findContributionRejectionByReferenceNoAction({referenceNo: rejection.referenceNo})
            ])
        ));

    deleteContributionRejectionTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributionRejectionTransactionAction),
            switchMap(action => this.depositService.deleteContributionRejectionTransaction(action.rejection, action.transaction)
                .pipe(
                    map(success => deleteContributionRejectionTransactionSuccessAction(success)),
                    catchError(error => of(deleteContributionRejectionTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionRejection))),
            concatMap(([action, rejection]: [TypedAction<any>, ContributionRejection]) => [
                findContributionRejectionByReferenceNoAction({referenceNo: rejection.referenceNo})
            ])
        ));
}
