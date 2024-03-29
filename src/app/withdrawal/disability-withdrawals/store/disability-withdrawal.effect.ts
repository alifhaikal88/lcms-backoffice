import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {DisabilityWithdrawal} from '@app/shared/models/disability-withdrawal.model';
import {selectDisabilityWithdrawal} from '@app/withdrawal/disability-withdrawals/store/disability-withdrawal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    claimDisabilityWithdrawalTaskAction,
    claimDisabilityWithdrawalTaskSuccessAction,
    completeDisabilityWithdrawalTaskAction,
    completeDisabilityWithdrawalTaskSuccessAction,
    countAssignedDisabilityWithdrawalAction,
    countAssignedDisabilityWithdrawalSuccessAction,
    countPooledDisabilityWithdrawalAction,
    countPooledDisabilityWithdrawalSuccessAction,
    findAssignedDisabilityWithdrawalsAction,
    findAssignedDisabilityWithdrawalsSuccessAction,
    findDisabilityWithdrawalByReferenceNoAction,
    findDisabilityWithdrawalByReferenceNoErrorAction,
    findDisabilityWithdrawalByReferenceNoSuccessAction,
    findDisabilityWithdrawalRecordByRecordIdAction,
    findDisabilityWithdrawalRecordByRecordIdSuccessAction,
    findDisabilityWithdrawalTaskByTaskIdAction,
    findDisabilityWithdrawalTaskByTaskIdSuccessAction,
    findPagedDisabilityWithdrawalsAction,
    findPagedDisabilityWithdrawalsSuccessAction,
    findPooledDisabilityWithdrawalsAction,
    findPooledDisabilityWithdrawalsSuccessAction,
    findRecordDisabilityWithdrawalsAction,
    findRecordDisabilityWithdrawalsSuccessAction,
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
    releaseDisabilityWithdrawalTaskAction,
    releaseDisabilityWithdrawalTaskSuccessAction,
    removeDisabilityWithdrawalTaskAction,
    removeDisabilityWithdrawalTaskSuccessAction,
    startDisabilityWithdrawalTaskAction,
    startDisabilityWithdrawalTaskSuccessAction,
    updateDisabilityWithdrawalAction,
    updateDisabilityWithdrawalSuccessAction,
} from '@app/withdrawal/disability-withdrawals/store/disability-withdrawal.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class DisabilityWithdrawalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private withdrawalService: WithdrawalService) {
    }

    findDisabilityWithdrawalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDisabilityWithdrawalByReferenceNoAction),
            switchMap(action => this.withdrawalService.findDisabilityWithdrawalByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findDisabilityWithdrawalByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findDisabilityWithdrawalByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedDisabilityWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedDisabilityWithdrawalsAction),
            switchMap(action => this.withdrawalService.findAssignedDisabilityWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findAssignedDisabilityWithdrawalsSuccessAction(result)),
                    catchError(err => of(
                        findDisabilityWithdrawalByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledDisabilityWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledDisabilityWithdrawalsAction),
            switchMap(action => this.withdrawalService.findPooledDisabilityWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findPooledDisabilityWithdrawalsSuccessAction(result)),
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

    findDisabilityWithdrawalTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findDisabilityWithdrawalTaskByTaskIdAction),
            switchMap(action => this.withdrawalService.findDisabilityWithdrawalTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findDisabilityWithdrawalTaskByTaskIdSuccessAction(task)),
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

    findDisabilityWithdrawalRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findDisabilityWithdrawalRecordByRecordIdAction),
            switchMap(action =>
                this.withdrawalService.findDisabilityWithdrawalRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findDisabilityWithdrawalRecordByRecordIdSuccessAction(record)),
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

    findRecordDisabilityWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordDisabilityWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findRecordDisabilityWithdrawals(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordDisabilityWithdrawalsSuccessAction(result)),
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

    findPagedDisabilityWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedDisabilityWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findPagedDisabilityWithdrawals(action.filter, action.page)
                    .pipe(
                        map(result => findPagedDisabilityWithdrawalsSuccessAction(result)),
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


    startDisabilityWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startDisabilityWithdrawalTaskAction),
            switchMap(starter => this.withdrawalService.startDisabilityWithdrawalTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/disability-withdrawals/workflow/task', success.result]);
                        return startDisabilityWithdrawalTaskSuccessAction(success);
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


    completeDisabilityWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeDisabilityWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.completeDisabilityWithdrawalTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/disability-withdrawals/inbox/assigned']);
                        return completeDisabilityWithdrawalTaskSuccessAction(success);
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


    claimDisabilityWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimDisabilityWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.claimDisabilityWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/disability-withdrawal-tasks/assigned']);
                            return claimDisabilityWithdrawalTaskSuccessAction(success);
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

    releaseDisabilityWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseDisabilityWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.releaseDisabilityWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/disability-withdrawal-tasks/assigned']);
                            return releaseDisabilityWithdrawalTaskSuccessAction(success);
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


    removeDisabilityWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeDisabilityWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.removeDisabilityWithdrawalTask(action.taskId, action.body)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/disability-withdrawal-tasks/assigned']);
                        return removeDisabilityWithdrawalTaskSuccessAction(success);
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


    updateDisabilityWithdrawal$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateDisabilityWithdrawalAction),
            switchMap(action => this.withdrawalService.updateDisabilityWithdrawal(action)
                .pipe(
                    concatMap((withdrawal: DisabilityWithdrawal) => [
                        updateDisabilityWithdrawalSuccessAction(withdrawal)]),
                    withLatestFrom(this.store.pipe(select(selectDisabilityWithdrawal))),
                    map((latest) => latest[1]),
                    map((request) => findDisabilityWithdrawalByReferenceNoAction({referenceNo: request.referenceNo})),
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


    countAssignedDisabilityWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedDisabilityWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countAssignedDisabilityWithdrawalTask()
                .pipe(
                    map(result => countAssignedDisabilityWithdrawalSuccessAction({count: result})),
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

    countPooledDisabilityWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countPooledDisabilityWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countPooledDisabilityWithdrawalTask()
                .pipe(
                    map(result => countPooledDisabilityWithdrawalSuccessAction({count: result})),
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
                    withLatestFrom(this.store.pipe(select(selectDisabilityWithdrawal))),
                    concatMap(([action, withdrawal]: [TypedAction<any>, DisabilityWithdrawal]) => [
                        findDisabilityWithdrawalByReferenceNoAction({referenceNo: withdrawal.referenceNo})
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
