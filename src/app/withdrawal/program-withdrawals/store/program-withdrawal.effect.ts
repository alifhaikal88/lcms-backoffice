import {catchError, concatMap, map, mergeMap, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {Action, select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {ProgramWithdrawal} from '@app/shared/models/program-withdrawal.model';
import {
    selectProgramWithdrawal
} from '@app/withdrawal/program-withdrawals/store/program-withdrawal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/state/toast.action';
import {
    claimProgramWithdrawalTaskAction,
    claimProgramWithdrawalTaskSuccessAction,
    completeProgramWithdrawalTaskAction,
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
    findRecordProgramWithdrawalsAction,
    findRecordProgramWithdrawalsSuccessAction,
    findProgramWithdrawalByReferenceNoAction,
    findProgramWithdrawalByReferenceNoErrorAction,
    findProgramWithdrawalByReferenceNoSuccessAction,
    findProgramWithdrawalRecordByRecordIdAction,
    findProgramWithdrawalRecordByRecordIdSuccessAction,
    findProgramWithdrawalTaskByTaskIdAction,
    findProgramWithdrawalTaskByTaskIdSuccessAction,
    releaseProgramWithdrawalTaskAction,
    releaseProgramWithdrawalTaskSuccessAction,
    removeProgramWithdrawalTaskAction,
    removeProgramWithdrawalTaskSuccessAction,
    startProgramWithdrawalTaskAction,
    startProgramWithdrawalTaskSuccessAction,
    updateProgramWithdrawalAction,
    updateProgramWithdrawalSuccessAction,
    findProgramWithdrawalDocumentsAction,
    findProgramWithdrawalDocumentsSuccessAction,
    uploadProgramWithdrawalDocumentAction,
    uploadProgramWithdrawalDocumentSuccessAction,
    uploadProgramWithdrawalDocumentErrorAction, completeProgramWithdrawalTaskSuccessAction,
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
                        this.router.navigate(['withdrawal/program-withdrawals/assigned', success.result]);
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
                        this.router.navigate(['withdrawal/program-withdrawals/assigned']);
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
                this.withdrawalService.claimProgramWithdrawalTask(action.taskIds)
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


    findProgramWithdrawalDocuments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findProgramWithdrawalDocumentsAction),
            switchMap(withdrawal =>
                this.withdrawalService.findProgramWithdrawalDocuments(withdrawal)
                    .pipe(
                        map(result => findProgramWithdrawalDocumentsSuccessAction({documents: result})),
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
    uploadProgramWithdrawalDocument$ = createEffect(() =>
        this.action$.pipe(
            ofType(uploadProgramWithdrawalDocumentAction),
            switchMap(action => this.withdrawalService.uploadProgramWithdrawalDocument(action.withdrawal, action.file)
                .pipe(
                    concatMap(success => [
                        uploadProgramWithdrawalDocumentSuccessAction(success),
                    ]),
                    withLatestFrom(this.store.pipe(select(selectProgramWithdrawal))),
                    concatMap(([action, withdrawal]: [TypedAction<any>, ProgramWithdrawal]) => [
                        findProgramWithdrawalByReferenceNoAction({referenceNo: withdrawal.referenceNo})
                    ]),
                    catchError(error => of(uploadProgramWithdrawalDocumentErrorAction(error)))
                )
            ),
        ));

}
