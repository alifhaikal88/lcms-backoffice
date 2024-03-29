import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {FiftyWithdrawal} from '@app/shared/models/fifty-withdrawal.model';
import {selectFiftyWithdrawal} from '@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    claimFiftyWithdrawalTaskAction,
    claimFiftyWithdrawalTaskSuccessAction,
    completeFiftyWithdrawalTaskAction,
    completeFiftyWithdrawalTaskSuccessAction,
    countAssignedFiftyWithdrawalAction,
    countAssignedFiftyWithdrawalSuccessAction,
    countPooledFiftyWithdrawalAction,
    countPooledFiftyWithdrawalSuccessAction,
    findAssignedFiftyWithdrawalsAction,
    findAssignedFiftyWithdrawalsSuccessAction,
    findFiftyWithdrawalByReferenceNoAction,
    findFiftyWithdrawalByReferenceNoErrorAction,
    findFiftyWithdrawalByReferenceNoSuccessAction,
    findFiftyWithdrawalRecordByRecordIdAction,
    findFiftyWithdrawalRecordByRecordIdSuccessAction,
    findFiftyWithdrawalTaskByTaskIdAction,
    findFiftyWithdrawalTaskByTaskIdSuccessAction,
    findPagedFiftyWithdrawalsAction,
    findPagedFiftyWithdrawalsSuccessAction,
    findPooledFiftyWithdrawalsAction,
    findPooledFiftyWithdrawalsSuccessAction,
    findRecordFiftyWithdrawalsAction,
    findRecordFiftyWithdrawalsSuccessAction,
    findTodayWithdrawalBudgetAction,
    findTodayWithdrawalBudgetSuccessAction,
    findWithdrawalDocumentChecklistsAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsAction,
    findWithdrawalTransactionsSuccessAction,
    pickupWithdrawalDocumentAction,
    pickupWithdrawalDocumentErrorAction,
    pickupWithdrawalDocumentSuccessAction,
    releaseFiftyWithdrawalTaskAction,
    releaseFiftyWithdrawalTaskSuccessAction,
    removeFiftyWithdrawalTaskAction,
    removeFiftyWithdrawalTaskSuccessAction,
    startFiftyWithdrawalTaskAction,
    startFiftyWithdrawalTaskSuccessAction,
    updateFiftyWithdrawalAction,
    updateFiftyWithdrawalSuccessAction,
} from '@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class FiftyWithdrawalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private withdrawalService: WithdrawalService) {
    }

    findFiftyWithdrawalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findFiftyWithdrawalByReferenceNoAction),
            switchMap(action => this.withdrawalService.findFiftyWithdrawalByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findFiftyWithdrawalByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findFiftyWithdrawalByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedFiftyWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedFiftyWithdrawalsAction),
            switchMap(action => this.withdrawalService.findAssignedFiftyWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findAssignedFiftyWithdrawalsSuccessAction(result)),
                    catchError(err => of(
                        findFiftyWithdrawalByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledFiftyWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledFiftyWithdrawalsAction),
            switchMap(action => this.withdrawalService.findPooledFiftyWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findPooledFiftyWithdrawalsSuccessAction(result)),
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

    findFiftyWithdrawalTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findFiftyWithdrawalTaskByTaskIdAction),
            switchMap(action => this.withdrawalService.findFiftyWithdrawalTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findFiftyWithdrawalTaskByTaskIdSuccessAction(task)),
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

    findFiftyWithdrawalRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findFiftyWithdrawalRecordByRecordIdAction),
            switchMap(action =>
                this.withdrawalService.findFiftyWithdrawalRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findFiftyWithdrawalRecordByRecordIdSuccessAction(record)),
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

    findRecordFiftyWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordFiftyWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findRecordFiftyWithdrawals(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordFiftyWithdrawalsSuccessAction(result)),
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

    findPagedFiftyWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedFiftyWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findPagedFiftyWithdrawals(action.filter, action.page)
                    .pipe(
                        map(result => findPagedFiftyWithdrawalsSuccessAction(result)),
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


    startFiftyWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startFiftyWithdrawalTaskAction),
            switchMap(starter => this.withdrawalService.startFiftyWithdrawalTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/fifty-withdrawals/workflow/task', success.result]);
                        return startFiftyWithdrawalTaskSuccessAction(success);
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


    completeFiftyWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeFiftyWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.completeFiftyWithdrawalTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/fifty-withdrawals/inbox/assigned']);
                        return completeFiftyWithdrawalTaskSuccessAction(success);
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


    claimFiftyWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimFiftyWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.claimFiftyWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/fifty-withdrawal-tasks/assigned']);
                            return claimFiftyWithdrawalTaskSuccessAction(success);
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

    releaseFiftyWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseFiftyWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.releaseFiftyWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/fifty-withdrawal-tasks/assigned']);
                            return releaseFiftyWithdrawalTaskSuccessAction(success);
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


    removeFiftyWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeFiftyWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.removeFiftyWithdrawalTask(action.taskId, action.body)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/fifty-withdrawal-tasks/assigned']);
                        return removeFiftyWithdrawalTaskSuccessAction(success);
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


    updateFiftyWithdrawal$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateFiftyWithdrawalAction),
            switchMap(action => this.withdrawalService.updateFiftyWithdrawal(action)
                .pipe(
                    concatMap((withdrawal: FiftyWithdrawal) => [
                        updateFiftyWithdrawalSuccessAction(withdrawal)]),
                    withLatestFrom(this.store.pipe(select(selectFiftyWithdrawal))),
                    map((latest) => latest[1]),
                    map((request) => findFiftyWithdrawalByReferenceNoAction({referenceNo: request.referenceNo})),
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


    countAssignedFiftyWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedFiftyWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countAssignedFiftyWithdrawalTask()
                .pipe(
                    map(result => countAssignedFiftyWithdrawalSuccessAction({count: result})),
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

    countPooledFiftyWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countPooledFiftyWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countPooledFiftyWithdrawalTask()
                .pipe(
                    map(result => countPooledFiftyWithdrawalSuccessAction({count: result})),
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
    findWithdrawalTransactions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalTransactionsAction),
            switchMap(withdrawal =>
                this.withdrawalService.findWithdrawalTransactions(withdrawal)
                    .pipe(
                        map(result => findWithdrawalTransactionsSuccessAction({transactions: result})),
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

    // documents
    findWithdrawalDocuments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalDocumentsAction),
            switchMap(withdrawal =>
                this.withdrawalService.findWithdrawalDocuments(withdrawal)
                    .pipe(
                        map(result => findWithdrawalDocumentsSuccessAction({documents: result})),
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

    pickupWithdrawalDocument$ = createEffect(() =>
        this.action$.pipe(
            ofType(pickupWithdrawalDocumentAction),
            switchMap(withdrawal => this.withdrawalService.pickupWithdrawalDocuments(withdrawal)
                .pipe(
                    concatMap(success => [
                        pickupWithdrawalDocumentSuccessAction(success),
                    ]),
                    withLatestFrom(this.store.pipe(select(selectFiftyWithdrawal))),
                    concatMap(([action, withdrawal]: [TypedAction<any>, FiftyWithdrawal]) => [
                        findFiftyWithdrawalByReferenceNoAction({referenceNo: withdrawal.referenceNo})
                    ]),
                    catchError(error => of(pickupWithdrawalDocumentErrorAction(error)))
                )
            ),
        ));


    // document checklists
    findWithdrawalDocumentChecklists$ = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalDocumentChecklistsAction),
            switchMap(withdrawal =>
                this.withdrawalService.findWithdrawalDocumentChecklists(withdrawal)
                    .pipe(
                        map(result => findWithdrawalDocumentChecklistsSuccessAction({checklists: result})),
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

    // budget
    findWithdrawalBudgets$ = createEffect(() =>
        this.action$.pipe(
            ofType(findTodayWithdrawalBudgetAction),
            switchMap(todayWithdrawal =>
                this.withdrawalService.findTodayWithdrawalBudget()
                    .pipe(
                        map(result => findTodayWithdrawalBudgetSuccessAction(result)),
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
