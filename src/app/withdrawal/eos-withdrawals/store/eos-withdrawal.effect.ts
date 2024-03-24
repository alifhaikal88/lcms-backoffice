import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {EosWithdrawal} from '@app/shared/models/eos-withdrawal.model';
import {selectEosWithdrawal} from '@app/withdrawal/eos-withdrawals/store/eos-withdrawal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    claimEosWithdrawalTaskAction,
    claimEosWithdrawalTaskSuccessAction,
    completeEosWithdrawalTaskAction,
    completeEosWithdrawalTaskSuccessAction,
    countAssignedEosWithdrawalAction,
    countAssignedEosWithdrawalSuccessAction,
    countPooledEosWithdrawalAction,
    countPooledEosWithdrawalSuccessAction,
    findAssignedEosWithdrawalsAction,
    findAssignedEosWithdrawalsSuccessAction,
    findEosWithdrawalByReferenceNoAction,
    findEosWithdrawalByReferenceNoErrorAction,
    findEosWithdrawalByReferenceNoSuccessAction,
    findEosWithdrawalRecordByRecordIdAction,
    findEosWithdrawalRecordByRecordIdSuccessAction,
    findEosWithdrawalTaskByTaskIdAction,
    findEosWithdrawalTaskByTaskIdSuccessAction,
    findPagedEosWithdrawalsAction,
    findPagedEosWithdrawalsSuccessAction,
    findPooledEosWithdrawalsAction,
    findPooledEosWithdrawalsSuccessAction,
    findRecordEosWithdrawalsAction,
    findRecordEosWithdrawalsSuccessAction,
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
    releaseEosWithdrawalTaskAction,
    releaseEosWithdrawalTaskSuccessAction,
    removeEosWithdrawalTaskAction,
    removeEosWithdrawalTaskSuccessAction,
    startEosWithdrawalTaskAction,
    startEosWithdrawalTaskSuccessAction,
    updateEosWithdrawalAction,
    updateEosWithdrawalSuccessAction,
} from '@app/withdrawal/eos-withdrawals/store/eos-withdrawal.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class EosWithdrawalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private withdrawalService: WithdrawalService) {
    }

    findEosWithdrawalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findEosWithdrawalByReferenceNoAction),
            switchMap(action => this.withdrawalService.findEosWithdrawalByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findEosWithdrawalByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findEosWithdrawalByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedEosWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedEosWithdrawalsAction),
            switchMap(action => this.withdrawalService.findAssignedEosWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findAssignedEosWithdrawalsSuccessAction(result)),
                    catchError(err => of(
                        findEosWithdrawalByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledEosWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledEosWithdrawalsAction),
            switchMap(action => this.withdrawalService.findPooledEosWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findPooledEosWithdrawalsSuccessAction(result)),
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

    findEosWithdrawalTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findEosWithdrawalTaskByTaskIdAction),
            switchMap(action => this.withdrawalService.findEosWithdrawalTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findEosWithdrawalTaskByTaskIdSuccessAction(task)),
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

    findEosWithdrawalRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findEosWithdrawalRecordByRecordIdAction),
            switchMap(action =>
                this.withdrawalService.findEosWithdrawalRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findEosWithdrawalRecordByRecordIdSuccessAction(record)),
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

    findRecordEosWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordEosWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findRecordEosWithdrawals(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordEosWithdrawalsSuccessAction(result)),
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

    findPagedEosWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedEosWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findPagedEosWithdrawals(action.filter, action.page)
                    .pipe(
                        map(result => findPagedEosWithdrawalsSuccessAction(result)),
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


    startEosWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startEosWithdrawalTaskAction),
            switchMap(starter => this.withdrawalService.startEosWithdrawalTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/eos-withdrawals/workflow/task', success.result]);
                        return startEosWithdrawalTaskSuccessAction(success);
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


    completeEosWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeEosWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.completeEosWithdrawalTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/eos-withdrawals/inbox/assigned']);
                        return completeEosWithdrawalTaskSuccessAction(success);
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


    claimEosWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimEosWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.claimEosWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/eos-withdrawal-tasks/assigned']);
                            return claimEosWithdrawalTaskSuccessAction(success);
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

    releaseEosWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseEosWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.releaseEosWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/eos-withdrawal-tasks/assigned']);
                            return releaseEosWithdrawalTaskSuccessAction(success);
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


    removeEosWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeEosWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.removeEosWithdrawalTask(action.taskId, action.body)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/eos-withdrawal-tasks/assigned']);
                        return removeEosWithdrawalTaskSuccessAction(success);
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


    updateEosWithdrawal$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateEosWithdrawalAction),
            switchMap(action => this.withdrawalService.updateEosWithdrawal(action)
                .pipe(
                    concatMap((withdrawal: EosWithdrawal) => [
                        updateEosWithdrawalSuccessAction(withdrawal)]),
                    withLatestFrom(this.store.pipe(select(selectEosWithdrawal))),
                    map((latest) => latest[1]),
                    map((request) => findEosWithdrawalByReferenceNoAction({referenceNo: request.referenceNo})),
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


    countAssignedEosWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedEosWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countAssignedEosWithdrawalTask()
                .pipe(
                    map(result => countAssignedEosWithdrawalSuccessAction({count: result})),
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

    countPooledEosWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countPooledEosWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countPooledEosWithdrawalTask()
                .pipe(
                    map(result => countPooledEosWithdrawalSuccessAction({count: result})),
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
                    withLatestFrom(this.store.pipe(select(selectEosWithdrawal))),
                    concatMap(([action, withdrawal]: [TypedAction<any>, EosWithdrawal]) => [
                        findEosWithdrawalByReferenceNoAction({referenceNo: withdrawal.referenceNo})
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
