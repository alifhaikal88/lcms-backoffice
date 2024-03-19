import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {WithdrawalAmendment} from '@app/shared/models/withdrawal-amendment.model';
import {selectWithdrawalAmendment} from '@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    claimWithdrawalAmendmentTaskAction,
    claimWithdrawalAmendmentTaskSuccessAction,
    completeWithdrawalAmendmentTaskAction,
    completeWithdrawalAmendmentTaskSuccessAction,
    countAssignedWithdrawalAmendmentAction,
    countAssignedWithdrawalAmendmentSuccessAction,
    countPooledWithdrawalAmendmentAction,
    countPooledWithdrawalAmendmentSuccessAction,
    findAssignedWithdrawalAmendmentsAction,
    findAssignedWithdrawalAmendmentsSuccessAction,
    findPagedWithdrawalAmendmentsAction,
    findPagedWithdrawalAmendmentsSuccessAction,
    findPooledWithdrawalAmendmentsAction,
    findPooledWithdrawalAmendmentsSuccessAction,
    findRecordWithdrawalAmendmentsAction,
    findRecordWithdrawalAmendmentsSuccessAction,
    findWithdrawalAmendmentByReferenceNoAction,
    findWithdrawalAmendmentByReferenceNoErrorAction,
    findWithdrawalAmendmentByReferenceNoSuccessAction,
    findWithdrawalAmendmentRecordByRecordIdAction,
    findWithdrawalAmendmentRecordByRecordIdSuccessAction,
    findWithdrawalAmendmentTaskByTaskIdAction,
    findWithdrawalAmendmentTaskByTaskIdSuccessAction,
    releaseWithdrawalAmendmentTaskAction,
    releaseWithdrawalAmendmentTaskSuccessAction,
    removeWithdrawalAmendmentTaskAction,
    removeWithdrawalAmendmentTaskSuccessAction,
    startWithdrawalAmendmentTaskAction,
    startWithdrawalAmendmentTaskSuccessAction,
    updateWithdrawalAmendmentAction,
    updateWithdrawalAmendmentSuccessAction,
} from '@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class WithdrawalAmendmentEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private withdrawalService: WithdrawalService) {
    }

    findWithdrawalAmendmentByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalAmendmentByReferenceNoAction),
            switchMap(action => this.withdrawalService.findWithdrawalAmendmentByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findWithdrawalAmendmentByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findWithdrawalAmendmentByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedWithdrawalAmendmentTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedWithdrawalAmendmentsAction),
            switchMap(action => this.withdrawalService.findAssignedWithdrawalAmendments(action.filter, action.page)
                .pipe(
                    map(result => findAssignedWithdrawalAmendmentsSuccessAction(result)),
                    catchError(err => of(
                        findWithdrawalAmendmentByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledWithdrawalAmendmentTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledWithdrawalAmendmentsAction),
            switchMap(action => this.withdrawalService.findPooledWithdrawalAmendments(action.filter, action.page)
                .pipe(
                    map(result => findPooledWithdrawalAmendmentsSuccessAction(result)),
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

    findWithdrawalAmendmentTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalAmendmentTaskByTaskIdAction),
            switchMap(action => this.withdrawalService.findWithdrawalAmendmentTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findWithdrawalAmendmentTaskByTaskIdSuccessAction(task)),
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

    findWithdrawalAmendmentRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalAmendmentRecordByRecordIdAction),
            switchMap(action =>
                this.withdrawalService.findWithdrawalAmendmentRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findWithdrawalAmendmentRecordByRecordIdSuccessAction(record)),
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

    findRecordWithdrawalAmendments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordWithdrawalAmendmentsAction),
            switchMap(action =>
                this.withdrawalService.findRecordWithdrawalAmendments(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordWithdrawalAmendmentsSuccessAction(result)),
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

    findPagedWithdrawalAmendments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedWithdrawalAmendmentsAction),
            switchMap(action =>
                this.withdrawalService.findPagedWithdrawalAmendments(action.filter, action.page)
                    .pipe(
                        map(result => findPagedWithdrawalAmendmentsSuccessAction(result)),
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


    startWithdrawalAmendmentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startWithdrawalAmendmentTaskAction),
            switchMap(starter => this.withdrawalService.startWithdrawalAmendmentTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/withdrawal-amendments/workflow/task', success.result]);
                        return startWithdrawalAmendmentTaskSuccessAction(success);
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


    completeWithdrawalAmendmentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeWithdrawalAmendmentTaskAction),
            switchMap(action => this.withdrawalService.completeWithdrawalAmendmentTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/withdrawal-amendments/inbox/assigned']);
                        return completeWithdrawalAmendmentTaskSuccessAction(success);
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


    claimWithdrawalAmendmentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimWithdrawalAmendmentTaskAction),
            switchMap(action =>
                this.withdrawalService.claimWithdrawalAmendmentTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/withdrawal-amendments/inbox/assigned']);
                            return claimWithdrawalAmendmentTaskSuccessAction(success);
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

    releaseWithdrawalAmendmentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseWithdrawalAmendmentTaskAction),
            switchMap(action =>
                this.withdrawalService.releaseWithdrawalAmendmentTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['withdrawal/withdrawal-amendment-tasks/assigned']);
                            return releaseWithdrawalAmendmentTaskSuccessAction(success);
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


    removeWithdrawalAmendmentTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeWithdrawalAmendmentTaskAction),
            switchMap(action => this.withdrawalService.removeWithdrawalAmendmentTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['withdrawal/withdrawal-amendment-tasks/assigned']);
                        return removeWithdrawalAmendmentTaskSuccessAction(success);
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


    updateWithdrawalAmendment$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateWithdrawalAmendmentAction),
            switchMap(action => this.withdrawalService.updateWithdrawalAmendment(action)
                .pipe(
                    concatMap((journal: WithdrawalAmendment) => [
                        updateWithdrawalAmendmentSuccessAction(journal)]),
                    withLatestFrom(this.store.pipe(select(selectWithdrawalAmendment))),
                    concatMap(([action, journal]: [TypedAction<any>, WithdrawalAmendment]) => [
                        findWithdrawalAmendmentByReferenceNoAction({referenceNo: journal.referenceNo})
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


    countAssignedWithdrawalAmendmentTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedWithdrawalAmendmentAction),
        switchMap(action =>
            this.withdrawalService.countAssignedWithdrawalAmendmentTask()
                .pipe(
                    map(result => countAssignedWithdrawalAmendmentSuccessAction({count: result})),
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

    countPooledWithdrawalAmendmentTask = createEffect(() => this.action$.pipe(
        ofType(countPooledWithdrawalAmendmentAction),
        switchMap(() =>
            this.withdrawalService.countPooledWithdrawalAmendmentTask()
                .pipe(
                    map(result => countPooledWithdrawalAmendmentSuccessAction({count: result})),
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
