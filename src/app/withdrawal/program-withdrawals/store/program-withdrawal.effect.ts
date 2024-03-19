import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {ProgramWithdrawal} from '@app/shared/models/program-withdrawal.model';
import {selectProgramWithdrawal} from '@app/withdrawal/program-withdrawals/store/program-withdrawal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    claimProgramWithdrawalTaskAction,
    claimProgramWithdrawalTaskSuccessAction,
    completeProgramWithdrawalTaskAction,
    completeProgramWithdrawalTaskSuccessAction,
    countAssignedProgramWithdrawalAction,
    countAssignedProgramWithdrawalSuccessAction,
    countPooledProgramWithdrawalAction,
    countPooledProgramWithdrawalSuccessAction,
    findAssignedProgramWithdrawalsAction,
    findAssignedProgramWithdrawalsSuccessAction,
    findPagedProgramWithdrawalsAction,
    findPagedProgramWithdrawalsSuccessAction,
    findPooledProgramWithdrawalsAction,
    findPooledProgramWithdrawalsSuccessAction,
    findProgramWithdrawalByReferenceNoAction,
    findProgramWithdrawalByReferenceNoErrorAction,
    findProgramWithdrawalByReferenceNoSuccessAction,
    findProgramWithdrawalRecordByRecordIdAction,
    findProgramWithdrawalRecordByRecordIdSuccessAction,
    findProgramWithdrawalTaskByTaskIdAction,
    findProgramWithdrawalTaskByTaskIdSuccessAction,
    findRecordProgramWithdrawalsAction,
    findRecordProgramWithdrawalsSuccessAction,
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
    releaseProgramWithdrawalTaskAction,
    releaseProgramWithdrawalTaskSuccessAction,
    removeProgramWithdrawalTaskAction,
    removeProgramWithdrawalTaskSuccessAction,
    startProgramWithdrawalTaskAction,
    startProgramWithdrawalTaskSuccessAction,
    updateProgramWithdrawalAction,
    updateProgramWithdrawalSuccessAction,
} from '@app/withdrawal/program-withdrawals/store/program-withdrawal.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class ProgramWithdrawalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private withdrawalService: WithdrawalService) {
    }

    findProgramWithdrawalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findProgramWithdrawalByReferenceNoAction),
            switchMap(action => this.withdrawalService.findProgramWithdrawalByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findProgramWithdrawalByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findProgramWithdrawalByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedProgramWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedProgramWithdrawalsAction),
            switchMap(action => this.withdrawalService.findAssignedProgramWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findAssignedProgramWithdrawalsSuccessAction(result)),
                    catchError(err => of(
                        findProgramWithdrawalByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledProgramWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledProgramWithdrawalsAction),
            switchMap(action => this.withdrawalService.findPooledProgramWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findPooledProgramWithdrawalsSuccessAction(result)),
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

    findProgramWithdrawalTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findProgramWithdrawalTaskByTaskIdAction),
            switchMap(action => this.withdrawalService.findProgramWithdrawalTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findProgramWithdrawalTaskByTaskIdSuccessAction(task)),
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

    findProgramWithdrawalRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findProgramWithdrawalRecordByRecordIdAction),
            switchMap(action =>
                this.withdrawalService.findProgramWithdrawalRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findProgramWithdrawalRecordByRecordIdSuccessAction(record)),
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

    findRecordProgramWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordProgramWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findRecordProgramWithdrawals(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordProgramWithdrawalsSuccessAction(result)),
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

    findPagedProgramWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedProgramWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findPagedProgramWithdrawals(action.filter, action.page)
                    .pipe(
                        map(result => findPagedProgramWithdrawalsSuccessAction(result)),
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


    startProgramWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startProgramWithdrawalTaskAction),
            switchMap(starter => this.withdrawalService.startProgramWithdrawalTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/program-withdrawals/workflow/task', success.result]);
                        return startProgramWithdrawalTaskSuccessAction(success);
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


    completeProgramWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeProgramWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.completeProgramWithdrawalTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/program-withdrawals/inbox/assigned']);
                        return completeProgramWithdrawalTaskSuccessAction(success);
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


    claimProgramWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimProgramWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.claimProgramWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/program-withdrawal-tasks/assigned']);
                            return claimProgramWithdrawalTaskSuccessAction(success);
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

    releaseProgramWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseProgramWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.releaseProgramWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/program-withdrawal-tasks/assigned']);
                            return releaseProgramWithdrawalTaskSuccessAction(success);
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


    removeProgramWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeProgramWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.removeProgramWithdrawalTask(action.taskId, action.body)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/program-withdrawal-tasks/assigned']);
                        return removeProgramWithdrawalTaskSuccessAction(success);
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


    updateProgramWithdrawal$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateProgramWithdrawalAction),
            switchMap(action => this.withdrawalService.updateProgramWithdrawal(action)
                .pipe(
                    concatMap((withdrawal: ProgramWithdrawal) => [
                        updateProgramWithdrawalSuccessAction(withdrawal)]),
                    withLatestFrom(this.store.pipe(select(selectProgramWithdrawal))),
                    map((latest) => latest[1]),
                    map((request) => findProgramWithdrawalByReferenceNoAction({referenceNo: request.referenceNo})),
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


    countAssignedProgramWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedProgramWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countAssignedProgramWithdrawalTask()
                .pipe(
                    map(result => countAssignedProgramWithdrawalSuccessAction({count: result})),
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

    countPooledProgramWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countPooledProgramWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countPooledProgramWithdrawalTask()
                .pipe(
                    map(result => countPooledProgramWithdrawalSuccessAction({count: result})),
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
                    withLatestFrom(this.store.pipe(select(selectProgramWithdrawal))),
                    concatMap(([action, withdrawal]: [TypedAction<any>, ProgramWithdrawal]) => [
                        findProgramWithdrawalByReferenceNoAction({referenceNo: withdrawal.referenceNo})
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
