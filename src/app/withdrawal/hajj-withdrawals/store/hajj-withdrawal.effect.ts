import {catchError, concatMap, map, mergeMap, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {HajjWithdrawal} from '@app/shared/models/hajj-withdrawal.model';
import {selectHajjWithdrawal} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {
    claimHajjWithdrawalTaskAction,
    claimHajjWithdrawalTaskSuccessAction,
    completeHajjWithdrawalTaskAction,
    completeHajjWithdrawalTaskSuccessAction,
    countHajjWithdrawalTaskAction,
    countHajjWithdrawalTaskSuccessAction,
    findArchivedHajjWithdrawalsAction,
    findArchivedHajjWithdrawalsSuccessAction,
    findAssignedHajjWithdrawalsAction,
    findAssignedHajjWithdrawalsSuccessAction,
    findHajjWithdrawalByReferenceNoAction,
    findHajjWithdrawalByReferenceNoErrorAction,
    findHajjWithdrawalByReferenceNoSuccessAction,
    findHajjWithdrawalRecordByRecordIdAction,
    findHajjWithdrawalRecordByRecordIdSuccessAction,
    findHajjWithdrawalTaskByTaskIdAction,
    findHajjWithdrawalTaskByTaskIdSuccessAction,
    findPagedHajjWithdrawalsAction,
    findPagedHajjWithdrawalsSuccessAction,
    findPooledHajjWithdrawalsAction,
    findPooledHajjWithdrawalsSuccessAction,
    findWithdrawalDocumentChecklistsAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsAction,
    findWithdrawalTransactionsSuccessAction,
    pickupWithdrawalDocumentAction,
    pickupWithdrawalDocumentErrorAction,
    pickupWithdrawalDocumentSuccessAction,
    releaseHajjWithdrawalTaskAction,
    releaseHajjWithdrawalTaskSuccessAction,
    removeHajjWithdrawalTaskAction,
    removeHajjWithdrawalTaskSuccessAction,
    startHajjWithdrawalTaskAction,
    startHajjWithdrawalTaskSuccessAction,
    updateHajjWithdrawalAction,
    updateHajjWithdrawalSuccessAction, uploadWithdrawalDocumentsAction,
} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {addAttachmentAction, addAttachmentSuccessAction} from "@app/storage/store";
import {
    findPagedCountryCodesAction,
    saveCountryCodeErrorAction
} from "@app/common/country-codes/store/country-code.action";
import {AttachmentService} from "@app/services/attachment.service";
import {findHajjWithdrawalDocumentsAction} from "@app/frontdesk/withdrawals/store/withdrawal.action";

@Injectable()
export class HajjWithdrawalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private withdrawalService: WithdrawalService) {
    }

    findHajjWithdrawalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findHajjWithdrawalByReferenceNoAction),
            switchMap(action => this.withdrawalService.findHajjWithdrawalByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findHajjWithdrawalByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findHajjWithdrawalByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedHajjWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedHajjWithdrawalsAction),
            switchMap(action => this.withdrawalService.findAssignedHajjWithdrawalTasks(action.filter, action.page)
                .pipe(
                    map(result => findAssignedHajjWithdrawalsSuccessAction(result)),
                    catchError(err => of(
                        findHajjWithdrawalByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledHajjWithdrawalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledHajjWithdrawalsAction),
            switchMap(action => this.withdrawalService.findPooledHajjWithdrawalTasks(action.filter, action.page)
                .pipe(
                    map(result => findPooledHajjWithdrawalsSuccessAction(result)),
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

    findHajjWithdrawalTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findHajjWithdrawalTaskByTaskIdAction),
            switchMap(action => this.withdrawalService.findHajjWithdrawalTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findHajjWithdrawalTaskByTaskIdSuccessAction(task)),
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

    findArchivedHajjWithdrawalRecords$ = createEffect(() =>
        this.action$.pipe(
            ofType(findArchivedHajjWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findArchivedHajjWithdrawalRecords(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findArchivedHajjWithdrawalsSuccessAction(result)),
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


    findHajjWithdrawalRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findHajjWithdrawalRecordByRecordIdAction),
            switchMap(action =>
                this.withdrawalService.findHajjWithdrawalRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findHajjWithdrawalRecordByRecordIdSuccessAction(record)),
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

    findPagedHajjWithdrawals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedHajjWithdrawalsAction),
            switchMap(action =>
                this.withdrawalService.findPagedHajjWithdrawals(action.filter, action.page)
                    .pipe(
                        map(result => findPagedHajjWithdrawalsSuccessAction(result)),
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


    startHajjWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startHajjWithdrawalTaskAction),
            switchMap(starter => this.withdrawalService.startHajjWithdrawalTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['/withdrawal/hajj-withdrawals/workflow/task', success.result]);
                        return startHajjWithdrawalTaskSuccessAction(success);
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


    completeHajjWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeHajjWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.completeHajjWithdrawalTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['/withdrawal/hajj-withdrawals/inbox/assigned']);
                        return completeHajjWithdrawalTaskSuccessAction(success);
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


    claimHajjWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimHajjWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.claimHajjWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['/withdrawal/hajj-withdrawal-tasks/assigned']);
                            return claimHajjWithdrawalTaskSuccessAction(success);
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

    releaseHajjWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseHajjWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.releaseHajjWithdrawalTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['/withdrawal/hajj-withdrawal-tasks/assigned']);
                            return releaseHajjWithdrawalTaskSuccessAction(success);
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


    removeHajjWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeHajjWithdrawalTaskAction),
            switchMap(action => this.withdrawalService.removeHajjWithdrawalTask(action.taskId, action.body)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['/withdrawal/hajj-withdrawal-tasks/assigned']);
                        return removeHajjWithdrawalTaskSuccessAction(success);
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


    updateHajjWithdrawal$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateHajjWithdrawalAction),
            switchMap(action => this.withdrawalService.updateHajjWithdrawal(action)
                .pipe(
                    concatMap((withdrawal: HajjWithdrawal) => [
                        updateHajjWithdrawalSuccessAction(withdrawal)]),
                    withLatestFrom(this.store.pipe(select(selectHajjWithdrawal))),
                    map((latest) => latest[1]),
                    map((request) => findHajjWithdrawalByReferenceNoAction({referenceNo: request.referenceNo})),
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
        )
    );

    countHajjWithdrawalTask = createEffect(() => this.action$.pipe(
            ofType(countHajjWithdrawalTaskAction),
            switchMap(action =>
                this.withdrawalService.countHajjWithdrawalTask()
                    .pipe(
                        map(result => countHajjWithdrawalTaskSuccessAction(result),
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
            )
        )
    );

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
                    withLatestFrom(this.store.pipe(select(selectHajjWithdrawal))),
                    concatMap(([action, withdrawal]: [TypedAction<any>, HajjWithdrawal]) => [
                        findHajjWithdrawalByReferenceNoAction({referenceNo: withdrawal.referenceNo})
                    ]),
                    catchError(error => of(pickupWithdrawalDocumentErrorAction(error)))
                )
            ),
        ));

    uploadDocument$ = createEffect(() =>
        this.action$.pipe(
            ofType(uploadWithdrawalDocumentsAction),
            switchMap((payload) => this.withdrawalService.uploadWithdrawalDocument( payload.withdrawal,
                payload.attachment)
                .pipe(
                    withLatestFrom(this.store.pipe(select(selectHajjWithdrawal))),
                    concatMap(([result, withdrawal]: [any, HajjWithdrawal]) => [
                        findHajjWithdrawalDocumentsAction(withdrawal)
                    ]),
                    catchError(err => of(
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));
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

}
