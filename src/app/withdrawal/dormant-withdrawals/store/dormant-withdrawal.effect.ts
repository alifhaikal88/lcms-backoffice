import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {DormantWithdrawal} from '@app/shared/models/dormant-withdrawal.model';
import {selectDormantWithdrawal} from '@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    claimDormantWithdrawalTaskAction,
    claimDormantWithdrawalTaskSuccessAction,
    completeDormantWithdrawalTaskAction,
    completeDormantWithdrawalTaskSuccessAction,
    countAssignedDormantWithdrawalAction,
    countAssignedDormantWithdrawalSuccessAction,
    countPooledDormantWithdrawalAction,
    countPooledDormantWithdrawalSuccessAction,
    findAssignedDormantWithdrawalsAction,
    findAssignedDormantWithdrawalsSuccessAction,
    findDormantWithdrawalByReferenceNoAction,
    findDormantWithdrawalByReferenceNoErrorAction,
    findDormantWithdrawalByReferenceNoSuccessAction,
    findDormantWithdrawalRecordByRecordIdAction,
    findDormantWithdrawalRecordByRecordIdSuccessAction,
    findDormantWithdrawalTaskByTaskIdAction,
    findDormantWithdrawalTaskByTaskIdSuccessAction,
    findPagedDormantWithdrawalsAction,
    findPagedDormantWithdrawalsSuccessAction,
    findPooledDormantWithdrawalsAction,
    findPooledDormantWithdrawalsSuccessAction,
    findRecordDormantWithdrawalsAction,
    findRecordDormantWithdrawalsSuccessAction,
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
    releaseDormantWithdrawalTaskAction,
    releaseDormantWithdrawalTaskSuccessAction,
    removeDormantWithdrawalTaskAction,
    removeDormantWithdrawalTaskSuccessAction,
    startDormantWithdrawalTaskAction,
    startDormantWithdrawalTaskSuccessAction,
    updateDormantWithdrawalAction,
    updateDormantWithdrawalSuccessAction,
} from '@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class DormantWithdrawalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private withdrawalService: WithdrawalService) {
    }

    findDormantWithdrawalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDormantWithdrawalByReferenceNoAction),
            switchMap(action => this.withdrawalService.findDormantWithdrawalByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findDormantWithdrawalByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findDormantWithdrawalByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedDormantWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedDormantWithdrawalsAction),
            switchMap(action => this.withdrawalService.findAssignedDormantWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findAssignedDormantWithdrawalsSuccessAction(result)),
                    catchError(err => of(
                        findDormantWithdrawalByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledDormantWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledDormantWithdrawalsAction),
            switchMap(action => this.withdrawalService.findPooledDormantWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findPooledDormantWithdrawalsSuccessAction(result)),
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

    findDormantWithdrawalTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findDormantWithdrawalTaskByTaskIdAction),
            switchMap(action => this.withdrawalService.findDormantWithdrawalTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findDormantWithdrawalTaskByTaskIdSuccessAction(task)),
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

    findDormantWithdrawalRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findDormantWithdrawalRecordByRecordIdAction),
            switchMap(action =>
                this.withdrawalService.findDormantWithdrawalRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findDormantWithdrawalRecordByRecordIdSuccessAction(record)),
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

    findRecordDormantWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordDormantWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findRecordDormantWithdrawals(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordDormantWithdrawalsSuccessAction(result)),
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

    findPagedDormantWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedDormantWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findPagedDormantWithdrawals(action.filter, action.page)
                    .pipe(
                        map(result => findPagedDormantWithdrawalsSuccessAction(result)),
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


    startDormantWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startDormantWithdrawalTaskAction),
            switchMap(starter => this.withdrawalService.startDormantWithdrawalTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/dormant-withdrawals/workflow/task', success.result]);
                        return startDormantWithdrawalTaskSuccessAction(success);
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


    completeDormantWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeDormantWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.completeDormantWithdrawalTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/dormant-withdrawals/inbox/assigned']);
                        return completeDormantWithdrawalTaskSuccessAction(success);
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


    claimDormantWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimDormantWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.claimDormantWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/dormant-withdrawal-tasks/assigned']);
                            return claimDormantWithdrawalTaskSuccessAction(success);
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

    releaseDormantWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseDormantWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.releaseDormantWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/dormant-withdrawal-tasks/assigned']);
                            return releaseDormantWithdrawalTaskSuccessAction(success);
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


    removeDormantWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeDormantWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.removeDormantWithdrawalTask(action.taskId, action.body)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/dormant-withdrawal-tasks/assigned']);
                        return removeDormantWithdrawalTaskSuccessAction(success);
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


    updateDormantWithdrawal$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateDormantWithdrawalAction),
            switchMap(action => this.withdrawalService.updateDormantWithdrawal(action)
                .pipe(
                    concatMap((withdrawal: DormantWithdrawal) => [
                        updateDormantWithdrawalSuccessAction(withdrawal)]),
                    withLatestFrom(this.store.pipe(select(selectDormantWithdrawal))),
                    map((latest) => latest[1]),
                    map((request) => findDormantWithdrawalByReferenceNoAction({referenceNo: request.referenceNo})),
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


    countAssignedDormantWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedDormantWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countAssignedDormantWithdrawalTask()
                .pipe(
                    map(result => countAssignedDormantWithdrawalSuccessAction({count: result})),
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

    countPooledDormantWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countPooledDormantWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countPooledDormantWithdrawalTask()
                .pipe(
                    map(result => countPooledDormantWithdrawalSuccessAction({count: result})),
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
                    withLatestFrom(this.store.pipe(select(selectDormantWithdrawal))),
                    concatMap(([action, withdrawal]: [TypedAction<any>, DormantWithdrawal]) => [
                        findDormantWithdrawalByReferenceNoAction({referenceNo: withdrawal.referenceNo})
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
