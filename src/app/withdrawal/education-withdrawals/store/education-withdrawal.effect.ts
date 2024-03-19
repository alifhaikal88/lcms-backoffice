import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {EducationWithdrawal} from '@app/shared/models/education-withdrawal.model';
import {selectEducationWithdrawal} from '@app/withdrawal/education-withdrawals/store/education-withdrawal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    claimEducationWithdrawalTaskAction,
    claimEducationWithdrawalTaskSuccessAction,
    completeEducationWithdrawalTaskAction,
    completeEducationWithdrawalTaskSuccessAction,
    countAssignedEducationWithdrawalAction,
    countAssignedEducationWithdrawalSuccessAction,
    countPooledEducationWithdrawalAction,
    countPooledEducationWithdrawalSuccessAction,
    findAssignedEducationWithdrawalsAction,
    findAssignedEducationWithdrawalsSuccessAction,
    findEducationWithdrawalByReferenceNoAction,
    findEducationWithdrawalByReferenceNoErrorAction,
    findEducationWithdrawalByReferenceNoSuccessAction,
    findEducationWithdrawalRecordByRecordIdAction,
    findEducationWithdrawalRecordByRecordIdSuccessAction,
    findEducationWithdrawalTaskByTaskIdAction,
    findEducationWithdrawalTaskByTaskIdSuccessAction,
    findPagedEducationWithdrawalsAction,
    findPagedEducationWithdrawalsSuccessAction,
    findPooledEducationWithdrawalsAction,
    findPooledEducationWithdrawalsSuccessAction,
    findRecordEducationWithdrawalsAction,
    findRecordEducationWithdrawalsSuccessAction,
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
    releaseEducationWithdrawalTaskAction,
    releaseEducationWithdrawalTaskSuccessAction,
    removeEducationWithdrawalTaskAction,
    removeEducationWithdrawalTaskSuccessAction,
    startEducationWithdrawalTaskAction,
    startEducationWithdrawalTaskSuccessAction,
    updateEducationWithdrawalAction,
    updateEducationWithdrawalSuccessAction,
} from '@app/withdrawal/education-withdrawals/store/education-withdrawal.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class EducationWithdrawalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private withdrawalService: WithdrawalService) {
    }

    findEducationWithdrawalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findEducationWithdrawalByReferenceNoAction),
            switchMap(action => this.withdrawalService.findEducationWithdrawalByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findEducationWithdrawalByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findEducationWithdrawalByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedEducationWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedEducationWithdrawalsAction),
            switchMap(action => this.withdrawalService.findAssignedEducationWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findAssignedEducationWithdrawalsSuccessAction(result)),
                    catchError(err => of(
                        findEducationWithdrawalByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledEducationWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledEducationWithdrawalsAction),
            switchMap(action => this.withdrawalService.findPooledEducationWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findPooledEducationWithdrawalsSuccessAction(result)),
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

    findEducationWithdrawalTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findEducationWithdrawalTaskByTaskIdAction),
            switchMap(action => this.withdrawalService.findEducationWithdrawalTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findEducationWithdrawalTaskByTaskIdSuccessAction(task)),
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

    findEducationWithdrawalRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findEducationWithdrawalRecordByRecordIdAction),
            switchMap(action =>
                this.withdrawalService.findEducationWithdrawalRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findEducationWithdrawalRecordByRecordIdSuccessAction(record)),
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

    findRecordEducationWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordEducationWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findRecordEducationWithdrawals(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordEducationWithdrawalsSuccessAction(result)),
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

    findPagedEducationWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedEducationWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findPagedEducationWithdrawals(action.filter, action.page)
                    .pipe(
                        map(result => findPagedEducationWithdrawalsSuccessAction(result)),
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


    startEducationWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startEducationWithdrawalTaskAction),
            switchMap(starter => this.withdrawalService.startEducationWithdrawalTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/education-withdrawals/workflow/task', success.result]);
                        return startEducationWithdrawalTaskSuccessAction(success);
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


    completeEducationWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeEducationWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.completeEducationWithdrawalTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/education-withdrawals/inbox/assigned']);
                        return completeEducationWithdrawalTaskSuccessAction(success);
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


    claimEducationWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimEducationWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.claimEducationWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/education-withdrawal-tasks/assigned']);
                            return claimEducationWithdrawalTaskSuccessAction(success);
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

    releaseEducationWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseEducationWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.releaseEducationWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/education-withdrawal-tasks/assigned']);
                            return releaseEducationWithdrawalTaskSuccessAction(success);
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


    removeEducationWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeEducationWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.removeEducationWithdrawalTask(action.taskId, action.body)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/education-withdrawal-tasks/assigned']);
                        return removeEducationWithdrawalTaskSuccessAction(success);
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


    updateEducationWithdrawal$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateEducationWithdrawalAction),
            switchMap(action => this.withdrawalService.updateEducationWithdrawal(action)
                .pipe(
                    concatMap((withdrawal: EducationWithdrawal) => [
                        updateEducationWithdrawalSuccessAction(withdrawal)]),
                    withLatestFrom(this.store.pipe(select(selectEducationWithdrawal))),
                    map((latest) => latest[1]),
                    map((request) => findEducationWithdrawalByReferenceNoAction({referenceNo: request.referenceNo})),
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


    countAssignedEducationWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedEducationWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countAssignedEducationWithdrawalTask()
                .pipe(
                    map(result => countAssignedEducationWithdrawalSuccessAction({count: result})),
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

    countPooledEducationWithdrawalTask = createEffect(() => this.action$.pipe(
        ofType(countPooledEducationWithdrawalAction),
        switchMap(action =>
            this.withdrawalService.countPooledEducationWithdrawalTask()
                .pipe(
                    map(result => countPooledEducationWithdrawalSuccessAction({count: result})),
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
                    withLatestFrom(this.store.pipe(select(selectEducationWithdrawal))),
                    concatMap(([action, withdrawal]: [TypedAction<any>, EducationWithdrawal]) => [
                        findEducationWithdrawalByReferenceNoAction({referenceNo: withdrawal.referenceNo})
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
