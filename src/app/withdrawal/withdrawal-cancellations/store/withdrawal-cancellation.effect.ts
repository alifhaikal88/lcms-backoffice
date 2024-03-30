import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {WithdrawalCancellation} from '@app/shared/models/withdrawal-cancellation.model';
import {
    selectWithdrawalCancellation
} from '@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    claimWithdrawalCancellationTaskAction,
    claimWithdrawalCancellationTaskSuccessAction,
    completeWithdrawalCancellationTaskAction,
    completeWithdrawalCancellationTaskSuccessAction,
    countAssignedWithdrawalCancellationAction,
    countAssignedWithdrawalCancellationSuccessAction,
    countPooledWithdrawalCancellationAction,
    countPooledWithdrawalCancellationSuccessAction,
    findAssignedWithdrawalCancellationsAction,
    findAssignedWithdrawalCancellationsSuccessAction,
    findPagedWithdrawalCancellationsAction,
    findPagedWithdrawalCancellationsSuccessAction,
    findPooledWithdrawalCancellationsAction,
    findPooledWithdrawalCancellationsSuccessAction,
    findRecordWithdrawalCancellationsAction,
    findRecordWithdrawalCancellationsSuccessAction,
    findWithdrawalCancellationByReferenceNoAction,
    findWithdrawalCancellationByReferenceNoErrorAction,
    findWithdrawalCancellationByReferenceNoSuccessAction,
    findWithdrawalCancellationRecordByRecordIdAction,
    findWithdrawalCancellationRecordByRecordIdSuccessAction,
    findWithdrawalCancellationTaskByTaskIdAction,
    findWithdrawalCancellationTaskByTaskIdSuccessAction,
    releaseWithdrawalCancellationTaskAction,
    releaseWithdrawalCancellationTaskSuccessAction,
    removeWithdrawalCancellationTaskAction,
    removeWithdrawalCancellationTaskSuccessAction,
    startWithdrawalCancellationTaskAction,
    startWithdrawalCancellationTaskSuccessAction,
    updateWithdrawalCancellationAction,
    updateWithdrawalCancellationSuccessAction,
} from '@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class WithdrawalCancellationEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private withdrawalService: WithdrawalService) {
    }

    findWithdrawalCancellationByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalCancellationByReferenceNoAction),
            switchMap(action => this.withdrawalService.findWithdrawalCancellationByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findWithdrawalCancellationByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findWithdrawalCancellationByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedWithdrawalCancellationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedWithdrawalCancellationsAction),
            switchMap(action => this.withdrawalService.findAssignedWithdrawalCancellations(action.filter, action.page)
                .pipe(
                    map(result => findAssignedWithdrawalCancellationsSuccessAction(result)),
                    catchError(err => of(
                        findWithdrawalCancellationByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledWithdrawalCancellationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledWithdrawalCancellationsAction),
            switchMap(action => this.withdrawalService.findPooledWithdrawalCancellations(action.filter, action.page)
                .pipe(
                    map(result => findPooledWithdrawalCancellationsSuccessAction(result)),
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

    findWithdrawalCancellationTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalCancellationTaskByTaskIdAction),
            switchMap(action => this.withdrawalService.findWithdrawalCancellationTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findWithdrawalCancellationTaskByTaskIdSuccessAction(task)),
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

    findWithdrawalCancellationRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalCancellationRecordByRecordIdAction),
            switchMap(action =>
                this.withdrawalService.findWithdrawalCancellationRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findWithdrawalCancellationRecordByRecordIdSuccessAction(record)),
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

    findRecordWithdrawalCancellations$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordWithdrawalCancellationsAction),
            switchMap(action =>
                this.withdrawalService.findRecordWithdrawalCancellations(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordWithdrawalCancellationsSuccessAction(result)),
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

    findPagedWithdrawalCancellations$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedWithdrawalCancellationsAction),
            switchMap(action =>
                this.withdrawalService.findPagedWithdrawalCancellations(action.filter, action.page)
                    .pipe(
                        map(result => findPagedWithdrawalCancellationsSuccessAction(result)),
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


    startWithdrawalCancellationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startWithdrawalCancellationTaskAction),
            switchMap(starter => this.withdrawalService.startWithdrawalCancellationTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/withdrawal-cancellations/workflow/task', success.result]);
                        return startWithdrawalCancellationTaskSuccessAction(success);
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


    completeWithdrawalCancellationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeWithdrawalCancellationTaskAction),
            switchMap(action => this.withdrawalService.completeWithdrawalCancellationTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/withdrawal-cancellations/inbox/assigned']);
                        return completeWithdrawalCancellationTaskSuccessAction(success);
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


    claimWithdrawalCancellationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimWithdrawalCancellationTaskAction),
            switchMap(action =>
                this.withdrawalService.claimWithdrawalCancellationTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/withdrawal-cancellations/inbox/assigned']);
                            return claimWithdrawalCancellationTaskSuccessAction(success);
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

    releaseWithdrawalCancellationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseWithdrawalCancellationTaskAction),
            switchMap(action =>
                this.withdrawalService.releaseWithdrawalCancellationTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['withdrawal/withdrawal-cancellation-tasks/assigned']);
                            return releaseWithdrawalCancellationTaskSuccessAction(success);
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


    removeWithdrawalCancellationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeWithdrawalCancellationTaskAction),
            switchMap(action => this.withdrawalService.removeWithdrawalCancellationTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['withdrawal/withdrawal-cancellation-tasks/assigned']);
                        return removeWithdrawalCancellationTaskSuccessAction(success);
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


    updateWithdrawalCancellation$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateWithdrawalCancellationAction),
            switchMap(action => this.withdrawalService.updateWithdrawalCancellation(action)
                .pipe(
                    concatMap((journal: WithdrawalCancellation) => [
                        updateWithdrawalCancellationSuccessAction(journal)]),
                    withLatestFrom(this.store.pipe(select(selectWithdrawalCancellation))),
                    concatMap(([action, journal]: [TypedAction<any>, WithdrawalCancellation]) => [
                        findWithdrawalCancellationByReferenceNoAction({referenceNo: journal.referenceNo})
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


    countAssignedWithdrawalCancellationTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedWithdrawalCancellationAction),
        switchMap(action =>
            this.withdrawalService.countAssignedWithdrawalCancellationTask()
                .pipe(
                    map(result => countAssignedWithdrawalCancellationSuccessAction({count: result})),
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

    countPooledWithdrawalCancellationTask = createEffect(() => this.action$.pipe(
        ofType(countPooledWithdrawalCancellationAction),
        switchMap(() =>
            this.withdrawalService.countPooledWithdrawalCancellationTask()
                .pipe(
                    map(result => countPooledWithdrawalCancellationSuccessAction({count: result})),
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
