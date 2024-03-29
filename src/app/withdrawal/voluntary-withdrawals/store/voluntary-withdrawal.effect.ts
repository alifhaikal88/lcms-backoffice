import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {VoluntaryWithdrawal} from '@app/shared/models/voluntary-withdrawal.model';
import {selectVoluntaryWithdrawal} from '@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    claimVoluntaryWithdrawalTaskAction,
    claimVoluntaryWithdrawalTaskSuccessAction,
    completeVoluntaryWithdrawalTaskAction,
    completeVoluntaryWithdrawalTaskSuccessAction,
    countAssignedVoluntaryWithdrawalAction,
    countAssignedVoluntaryWithdrawalSuccessAction,
    countPooledVoluntaryWithdrawalAction,
    countPooledVoluntaryWithdrawalSuccessAction,
    findAssignedVoluntaryWithdrawalsAction,
    findAssignedVoluntaryWithdrawalsSuccessAction,
    findVoluntaryWithdrawalByReferenceNoAction,
    findVoluntaryWithdrawalByReferenceNoErrorAction,
    findVoluntaryWithdrawalByReferenceNoSuccessAction,
    findVoluntaryWithdrawalRecordByRecordIdAction,
    findVoluntaryWithdrawalRecordByRecordIdSuccessAction,
    findVoluntaryWithdrawalTaskByTaskIdAction,
    findVoluntaryWithdrawalTaskByTaskIdSuccessAction,
    findPagedVoluntaryWithdrawalsAction,
    findPagedVoluntaryWithdrawalsSuccessAction,
    findPooledVoluntaryWithdrawalsAction,
    findPooledVoluntaryWithdrawalsSuccessAction,
    findRecordVoluntaryWithdrawalsAction,
    findRecordVoluntaryWithdrawalsSuccessAction,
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
    releaseVoluntaryWithdrawalTaskAction,
    releaseVoluntaryWithdrawalTaskSuccessAction,
    removeVoluntaryWithdrawalTaskAction,
    removeVoluntaryWithdrawalTaskSuccessAction,
    startVoluntaryWithdrawalTaskAction,
    startVoluntaryWithdrawalTaskSuccessAction,
    updateVoluntaryWithdrawalAction,
    updateVoluntaryWithdrawalSuccessAction,
} from '@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class VoluntaryWithdrawalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private withdrawalService: WithdrawalService) {
    }

    findVoluntaryWithdrawalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findVoluntaryWithdrawalByReferenceNoAction),
            switchMap(action => this.withdrawalService.findVoluntaryWithdrawalByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findVoluntaryWithdrawalByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findVoluntaryWithdrawalByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedVoluntaryWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedVoluntaryWithdrawalsAction),
            switchMap(action => this.withdrawalService.findAssignedVoluntaryWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findAssignedVoluntaryWithdrawalsSuccessAction(result)),
                    catchError(err => of(
                        findVoluntaryWithdrawalByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledVoluntaryWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledVoluntaryWithdrawalsAction),
            switchMap(action => this.withdrawalService.findPooledVoluntaryWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findPooledVoluntaryWithdrawalsSuccessAction(result)),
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

    findVoluntaryWithdrawalTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findVoluntaryWithdrawalTaskByTaskIdAction),
            switchMap(action => this.withdrawalService.findVoluntaryWithdrawalTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findVoluntaryWithdrawalTaskByTaskIdSuccessAction(task)),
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

    findVoluntaryWithdrawalRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findVoluntaryWithdrawalRecordByRecordIdAction),
            switchMap(action =>
                this.withdrawalService.findVoluntaryWithdrawalRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findVoluntaryWithdrawalRecordByRecordIdSuccessAction(record)),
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

    findRecordVoluntaryWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordVoluntaryWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findRecordVoluntaryWithdrawals(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordVoluntaryWithdrawalsSuccessAction(result)),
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

    findPagedVoluntaryWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedVoluntaryWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findPagedVoluntaryWithdrawals(action.filter, action.page)
                    .pipe(
                        map(result => findPagedVoluntaryWithdrawalsSuccessAction(result)),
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


    startVoluntaryWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startVoluntaryWithdrawalTaskAction),
            switchMap(starter => this.withdrawalService.startVoluntaryWithdrawalTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/voluntary-withdrawals/workflow/task', success.result]);
                        return startVoluntaryWithdrawalTaskSuccessAction(success);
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


    completeVoluntaryWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeVoluntaryWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.completeVoluntaryWithdrawalTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/voluntary-withdrawals/inbox/assigned']);
                        return completeVoluntaryWithdrawalTaskSuccessAction(success);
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


    claimVoluntaryWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimVoluntaryWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.claimVoluntaryWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/voluntary-withdrawal-tasks/assigned']);
                            return claimVoluntaryWithdrawalTaskSuccessAction(success);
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

    releaseVoluntaryWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseVoluntaryWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.releaseVoluntaryWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/voluntary-withdrawal-tasks/assigned']);
                            return releaseVoluntaryWithdrawalTaskSuccessAction(success);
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


    removeVoluntaryWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeVoluntaryWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.removeVoluntaryWithdrawalTask(action.taskId, action.body)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/voluntary-withdrawal-tasks/assigned']);
                        return removeVoluntaryWithdrawalTaskSuccessAction(success);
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


    updateVoluntaryWithdrawal$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateVoluntaryWithdrawalAction),
            switchMap(action => this.withdrawalService.updateVoluntaryWithdrawal(action)
                .pipe(
                    concatMap((withdrawal: VoluntaryWithdrawal) => [
                        updateVoluntaryWithdrawalSuccessAction(withdrawal)]),
                    withLatestFrom(this.store.pipe(select(selectVoluntaryWithdrawal))),
                    map((latest) => latest[1]),
                    map((request) => findVoluntaryWithdrawalByReferenceNoAction({referenceNo: request.referenceNo})),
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


    countAssignedVoluntaryWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedVoluntaryWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countAssignedVoluntaryWithdrawalTask()
                .pipe(
                    map(result => countAssignedVoluntaryWithdrawalSuccessAction({count: result})),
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

    countPooledVoluntaryWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countPooledVoluntaryWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countPooledVoluntaryWithdrawalTask()
                .pipe(
                    map(result => countPooledVoluntaryWithdrawalSuccessAction({count: result})),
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
                    withLatestFrom(this.store.pipe(select(selectVoluntaryWithdrawal))),
                    concatMap(([action, withdrawal]: [TypedAction<any>, VoluntaryWithdrawal]) => [
                        findVoluntaryWithdrawalByReferenceNoAction({referenceNo: withdrawal.referenceNo})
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
