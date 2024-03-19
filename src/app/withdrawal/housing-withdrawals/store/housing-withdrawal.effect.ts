import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {HousingWithdrawal} from '@app/shared/models/housing-withdrawal.model';
import {selectHousingWithdrawal} from '@app/withdrawal/housing-withdrawals/store/housing-withdrawal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    claimHousingWithdrawalTaskAction,
    claimHousingWithdrawalTaskSuccessAction,
    completeHousingWithdrawalTaskAction,
    completeHousingWithdrawalTaskSuccessAction,
    countAssignedHousingWithdrawalAction,
    countAssignedHousingWithdrawalSuccessAction,
    countPooledHousingWithdrawalAction,
    countPooledHousingWithdrawalSuccessAction,
    findAssignedHousingWithdrawalsAction,
    findAssignedHousingWithdrawalsSuccessAction,
    findHousingWithdrawalByReferenceNoAction,
    findHousingWithdrawalByReferenceNoErrorAction,
    findHousingWithdrawalByReferenceNoSuccessAction,
    findHousingWithdrawalRecordByRecordIdAction,
    findHousingWithdrawalRecordByRecordIdSuccessAction,
    findHousingWithdrawalTaskByTaskIdAction,
    findHousingWithdrawalTaskByTaskIdSuccessAction,
    findPagedHousingWithdrawalsAction,
    findPagedHousingWithdrawalsSuccessAction,
    findPooledHousingWithdrawalsAction,
    findPooledHousingWithdrawalsSuccessAction,
    findRecordHousingWithdrawalsAction,
    findRecordHousingWithdrawalsSuccessAction,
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
    releaseHousingWithdrawalTaskAction,
    releaseHousingWithdrawalTaskSuccessAction,
    removeHousingWithdrawalTaskAction,
    removeHousingWithdrawalTaskSuccessAction,
    startHousingWithdrawalTaskAction,
    startHousingWithdrawalTaskSuccessAction,
    updateHousingWithdrawalAction,
    updateHousingWithdrawalSuccessAction,
} from '@app/withdrawal/housing-withdrawals/store/housing-withdrawal.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class HousingWithdrawalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private withdrawalService: WithdrawalService) {
    }

    findHousingWithdrawalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findHousingWithdrawalByReferenceNoAction),
            switchMap(action => this.withdrawalService.findHousingWithdrawalByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findHousingWithdrawalByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findHousingWithdrawalByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedHousingWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedHousingWithdrawalsAction),
            switchMap(action => this.withdrawalService.findAssignedHousingWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findAssignedHousingWithdrawalsSuccessAction(result)),
                    catchError(err => of(
                        findHousingWithdrawalByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledHousingWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledHousingWithdrawalsAction),
            switchMap(action => this.withdrawalService.findPooledHousingWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findPooledHousingWithdrawalsSuccessAction(result)),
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

    findHousingWithdrawalTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findHousingWithdrawalTaskByTaskIdAction),
            switchMap(action => this.withdrawalService.findHousingWithdrawalTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findHousingWithdrawalTaskByTaskIdSuccessAction(task)),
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

    findHousingWithdrawalRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findHousingWithdrawalRecordByRecordIdAction),
            switchMap(action =>
                this.withdrawalService.findHousingWithdrawalRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findHousingWithdrawalRecordByRecordIdSuccessAction(record)),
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

    findRecordHousingWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordHousingWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findRecordHousingWithdrawals(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordHousingWithdrawalsSuccessAction(result)),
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

    findPagedHousingWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedHousingWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findPagedHousingWithdrawals(action.filter, action.page)
                    .pipe(
                        map(result => findPagedHousingWithdrawalsSuccessAction(result)),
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


    startHousingWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startHousingWithdrawalTaskAction),
            switchMap(starter => this.withdrawalService.startHousingWithdrawalTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/housing-withdrawals/workflow/task', success.result]);
                        return startHousingWithdrawalTaskSuccessAction(success);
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


    completeHousingWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeHousingWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.completeHousingWithdrawalTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/housing-withdrawals/inbox/assigned']);
                        return completeHousingWithdrawalTaskSuccessAction(success);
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


    claimHousingWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimHousingWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.claimHousingWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/housing-withdrawal-tasks/assigned']);
                            return claimHousingWithdrawalTaskSuccessAction(success);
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

    releaseHousingWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseHousingWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.releaseHousingWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/housing-withdrawal-tasks/assigned']);
                            return releaseHousingWithdrawalTaskSuccessAction(success);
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


    removeHousingWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeHousingWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.removeHousingWithdrawalTask(action.taskId, action.body)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/housing-withdrawal-tasks/assigned']);
                        return removeHousingWithdrawalTaskSuccessAction(success);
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


    updateHousingWithdrawal$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateHousingWithdrawalAction),
            switchMap(action => this.withdrawalService.updateHousingWithdrawal(action)
                .pipe(
                    concatMap((withdrawal: HousingWithdrawal) => [
                        updateHousingWithdrawalSuccessAction(withdrawal)]),
                    withLatestFrom(this.store.pipe(select(selectHousingWithdrawal))),
                    map((latest) => latest[1]),
                    map((request) => findHousingWithdrawalByReferenceNoAction({referenceNo: request.referenceNo})),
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


    countAssignedHousingWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedHousingWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countAssignedHousingWithdrawalTask()
                .pipe(
                    map(result => countAssignedHousingWithdrawalSuccessAction({count: result})),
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

    countPooledHousingWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countPooledHousingWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countPooledHousingWithdrawalTask()
                .pipe(
                    map(result => countPooledHousingWithdrawalSuccessAction({count: result})),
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
                    withLatestFrom(this.store.pipe(select(selectHousingWithdrawal))),
                    concatMap(([action, withdrawal]: [TypedAction<any>, HousingWithdrawal]) => [
                        findHousingWithdrawalByReferenceNoAction({referenceNo: withdrawal.referenceNo})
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
