import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {DeathWithdrawal} from '@app/shared/models/death-withdrawal.model';
import {selectDeathWithdrawal} from '@app/withdrawal/death-withdrawals/store/death-withdrawal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    addDeathWithdrawalBeneficiaryAction,
    addDeathWithdrawalBeneficiarySuccessAction,
    claimDeathWithdrawalTaskAction,
    claimDeathWithdrawalTaskSuccessAction,
    completeDeathWithdrawalTaskAction,
    completeDeathWithdrawalTaskSuccessAction,
    countAssignedDeathWithdrawalAction,
    countAssignedDeathWithdrawalSuccessAction,
    countPooledDeathWithdrawalAction,
    countPooledDeathWithdrawalSuccessAction,
    deleteDeathWithdrawalBeneficiaryAction,
    deleteDeathWithdrawalBeneficiarySuccessAction,
    findAssignedDeathWithdrawalsAction,
    findAssignedDeathWithdrawalsSuccessAction,
    findDeathWithdrawalBeneficiariesAction,
    findDeathWithdrawalBeneficiariesSuccessAction,
    findDeathWithdrawalByReferenceNoAction,
    findDeathWithdrawalByReferenceNoErrorAction,
    findDeathWithdrawalByReferenceNoSuccessAction,
    findDeathWithdrawalRecordByRecordIdAction,
    findDeathWithdrawalRecordByRecordIdSuccessAction,
    findDeathWithdrawalTaskByTaskIdAction,
    findDeathWithdrawalTaskByTaskIdSuccessAction,
    findPagedDeathWithdrawalsAction,
    findPagedDeathWithdrawalsSuccessAction,
    findPooledDeathWithdrawalsAction,
    findPooledDeathWithdrawalsSuccessAction,
    findRecordDeathWithdrawalsAction,
    findRecordDeathWithdrawalsSuccessAction,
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
    releaseDeathWithdrawalTaskAction,
    releaseDeathWithdrawalTaskSuccessAction,
    removeDeathWithdrawalTaskAction,
    removeDeathWithdrawalTaskSuccessAction,
    startDeathWithdrawalTaskAction,
    startDeathWithdrawalTaskSuccessAction,
    updateDeathWithdrawalAction, updateDeathWithdrawalBeneficiaryAction, updateDeathWithdrawalBeneficiarySuccessAction,
    updateDeathWithdrawalSuccessAction,
} from '@app/withdrawal/death-withdrawals/store/death-withdrawal.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class DeathWithdrawalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private withdrawalService: WithdrawalService) {
    }

    findDeathWithdrawalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDeathWithdrawalByReferenceNoAction),
            switchMap(action => this.withdrawalService.findDeathWithdrawalByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findDeathWithdrawalByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findDeathWithdrawalByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedDeathWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedDeathWithdrawalsAction),
            switchMap(action => this.withdrawalService.findAssignedDeathWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findAssignedDeathWithdrawalsSuccessAction(result)),
                    catchError(err => of(
                        findDeathWithdrawalByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledDeathWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledDeathWithdrawalsAction),
            switchMap(action => this.withdrawalService.findPooledDeathWithdrawals(action.filter, action.page)
                .pipe(
                    map(result => findPooledDeathWithdrawalsSuccessAction(result)),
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

    findDeathWithdrawalTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findDeathWithdrawalTaskByTaskIdAction),
            switchMap(action => this.withdrawalService.findDeathWithdrawalTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findDeathWithdrawalTaskByTaskIdSuccessAction(task)),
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

    findDeathWithdrawalRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findDeathWithdrawalRecordByRecordIdAction),
            switchMap(action =>
                this.withdrawalService.findDeathWithdrawalRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findDeathWithdrawalRecordByRecordIdSuccessAction(record)),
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

    findRecordDeathWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordDeathWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findRecordDeathWithdrawals(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordDeathWithdrawalsSuccessAction(result)),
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

    findPagedDeathWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedDeathWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findPagedDeathWithdrawals(action.filter, action.page)
                    .pipe(
                        map(result => findPagedDeathWithdrawalsSuccessAction(result)),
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


    startDeathWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startDeathWithdrawalTaskAction),
            switchMap(starter => this.withdrawalService.startDeathWithdrawalTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/death-withdrawals/workflow/task', success.result]);
                        return startDeathWithdrawalTaskSuccessAction(success);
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


    completeDeathWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeDeathWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.completeDeathWithdrawalTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/death-withdrawals/inbox/assigned']);
                        return completeDeathWithdrawalTaskSuccessAction(success);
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


    claimDeathWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimDeathWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.claimDeathWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/death-withdrawal-tasks/assigned']);
                            return claimDeathWithdrawalTaskSuccessAction(success);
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

    releaseDeathWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseDeathWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.releaseDeathWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['withdrawal/death-withdrawal-tasks/assigned']);
                            return releaseDeathWithdrawalTaskSuccessAction(success);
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


    removeDeathWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeDeathWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.removeDeathWithdrawalTask(action.taskId, action.body)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['withdrawal/death-withdrawal-tasks/assigned']);
                        return removeDeathWithdrawalTaskSuccessAction(success);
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


    updateDeathWithdrawal$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateDeathWithdrawalAction),
            switchMap(action => this.withdrawalService.updateDeathWithdrawal(action)
                .pipe(
                    concatMap((withdrawal: DeathWithdrawal) => [
                        updateDeathWithdrawalSuccessAction(withdrawal)]),
                    withLatestFrom(this.store.pipe(select(selectDeathWithdrawal))),
                    map((latest) => latest[1]),
                    map((request) => findDeathWithdrawalByReferenceNoAction({referenceNo: request.referenceNo})),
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


    // countAssignedDeathWithdrawalTask = createEffect(() => this.action$.pipe(
    //     ofType(countAssignedDeathWithdrawalAction),
    //     switchMap(action =>
    //         this.withdrawalService.countAssignedDeathWithdrawalTask()
    //             .pipe(
    //                 map(result => countAssignedDeathWithdrawalSuccessAction({count: result})),
    //                 catchError(err => of(toastErrorAction({
    //                     payload: {
    //                         life: 5000,
    //                         severity: 'error',
    //                         summary: 'Fail',
    //                         detail: err.error.message
    //                     }
    //                 })))
    //             )
    //     )
    // ));


    // related
    // beneficiaries
    findDeathWithdrawalBeneficiariess$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDeathWithdrawalBeneficiariesAction),
            switchMap(withdrawal =>
                this.withdrawalService.findDeathWithdrawalBeneficiaries(withdrawal)
                    .pipe(
                        map(result => findDeathWithdrawalBeneficiariesSuccessAction({beneficiaries: result})),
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

    addDeathWithdrawalBeneficiary$ = createEffect(() =>
        this.action$.pipe(
            ofType(addDeathWithdrawalBeneficiaryAction),
            switchMap(action =>
                this.withdrawalService.addDeathWithdrawalBeneficiary(action.withdrawal, action.beneficiary)
                    .pipe(
                        map(succes => addDeathWithdrawalBeneficiarySuccessAction(succes)),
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

    updateDeathWithdrawalBeneficiary$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateDeathWithdrawalBeneficiaryAction),
            switchMap(action =>
                this.withdrawalService.updateDeathWithdrawalBeneficiary(action.withdrawal, action.beneficiary)
                    .pipe(
                        map(succes => updateDeathWithdrawalBeneficiarySuccessAction(succes)),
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

    deleteDeathWithdrawalBeneficiary$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteDeathWithdrawalBeneficiaryAction),
            switchMap(action =>
                this.withdrawalService.deleteDeathWithdrawalBeneficiary(action.withdrawal, action.beneficiary)
                    .pipe(
                        map(succes => deleteDeathWithdrawalBeneficiarySuccessAction(succes)),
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
                    withLatestFrom(this.store.pipe(select(selectDeathWithdrawal))),
                    concatMap(([action, withdrawal]: [TypedAction<any>, DeathWithdrawal]) => [
                        findDeathWithdrawalByReferenceNoAction({referenceNo: withdrawal.referenceNo})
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
