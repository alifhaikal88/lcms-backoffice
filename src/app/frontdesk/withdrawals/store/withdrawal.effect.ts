import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {FrontdeskService} from '@app/services/frontdesk.service';
import {ProgramWithdrawal} from '@app/shared/models/program-withdrawal.model';
import {selectProgramWithdrawal} from '@app/withdrawal/program-withdrawals/store/program-withdrawal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {
    checkProgramWithdrawalEligibilityAction,
    checkProgramWithdrawalEligibilitySuccessAction,
    completeProgramWithdrawalTaskAction,
    completeProgramWithdrawalTaskSuccessAction,
    findAssignedProgramWithdrawalsAction,
    findAssignedProgramWithdrawalsSuccessAction,
    findPooledProgramWithdrawalsAction,
    findPooledProgramWithdrawalsSuccessAction,
    findProgramWithdrawalByReferenceNoAction,
    findProgramWithdrawalByReferenceNoErrorAction,
    findProgramWithdrawalByReferenceNoSuccessAction,
    findProgramWithdrawalDocumentChecklistsAction,
    findProgramWithdrawalDocumentChecklistsSuccessAction,
    findProgramWithdrawalDocumentsAction,
    findProgramWithdrawalDocumentsSuccessAction,
    findProgramWithdrawalTaskByTaskIdAction,
    findProgramWithdrawalTaskByTaskIdSuccessAction,
    lookupWithdrawalTrackerByWithdrawalNoAction,
    lookupWithdrawalTrackerByWithdrawalNoErrorAction,
    lookupWithdrawalTrackerByWithdrawalNoSuccessAction,
    lookupWithdrawalTrackersByMilitaryNoAction,
    lookupWithdrawalTrackersByMilitaryNoErrorAction,
    lookupWithdrawalTrackersByMilitaryNoSuccessAction,
    lookupWithdrawalTrackersByNricNoAction,
    lookupWithdrawalTrackersByNricNoErrorAction,
    lookupWithdrawalTrackersByNricNoSuccessAction,
    pickupProgramWithdrawalDocumentAction,
    pickupProgramWithdrawalDocumentErrorAction,
    pickupProgramWithdrawalDocumentSuccessAction,
    removeProgramWithdrawalTaskAction,
    removeProgramWithdrawalTaskSuccessAction,
    startProgramWithdrawalTaskAction,
    startProgramWithdrawalTaskSuccessAction,
    updateProgramWithdrawalAction,
    updateProgramWithdrawalSuccessAction
} from "@app/frontdesk/withdrawals/store/withdrawal.action";

@Injectable()
export class WithdrawalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private frontdeskService: FrontdeskService) {
    }

    // withdrawal tracker
    lookupWithdrawalByWithdrawalNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupWithdrawalTrackerByWithdrawalNoAction),
            switchMap(action => this.frontdeskService.lookupWithdrawalTrackerByWithdrawalNo(action.withdrawalNo)
                .pipe(
                    map(result => lookupWithdrawalTrackerByWithdrawalNoSuccessAction(result)),
                    catchError(err => of(
                        lookupWithdrawalTrackerByWithdrawalNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    lookupWithdrawalByMilitaryNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupWithdrawalTrackersByMilitaryNoAction),
            switchMap(action => this.frontdeskService.lookupWithdrawalTrackersByMilitaryNo(action.militaryNo)
                .pipe(
                    map(result => lookupWithdrawalTrackersByMilitaryNoSuccessAction({trackers:result})),
                    catchError(err => of(
                        lookupWithdrawalTrackersByMilitaryNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    lookupWithdrawalByNricNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupWithdrawalTrackersByNricNoAction),
            switchMap(action => this.frontdeskService.lookupWithdrawalTrackersByNricNo(action.nricNo)
                .pipe(
                    map(result => lookupWithdrawalTrackersByNricNoSuccessAction({trackers:result})),
                    catchError(err => of(
                        lookupWithdrawalTrackersByNricNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));



    // program withdrawa
    findProgramWithdrawalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findProgramWithdrawalByReferenceNoAction),
            switchMap(action => this.frontdeskService.findProgramWithdrawalByReferenceNo(action.referenceNo)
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
            switchMap(action => this.frontdeskService.findAssignedProgramWithdrawals(action.filter, action.limit, action.page)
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
            switchMap(action => this.frontdeskService.findPooledProgramWithdrawals(action.filter, action.limit, action.page)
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

    findProgramWithdrawalTaskByTaskId$ = createEffect(() =>
        this.action$.pipe(
            ofType(findProgramWithdrawalTaskByTaskIdAction),
            switchMap(action => this.frontdeskService.findProgramWithdrawalTaskByTaskId(action.taskId)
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

    checkProgramWithdrawalEligibility$ = createEffect(() =>
        this.action$.pipe(
            ofType(checkProgramWithdrawalEligibilityAction),
            switchMap(checker => this.frontdeskService.checkProgramWithdrawalEligibility(checker)
                .pipe(
                    map(result => checkProgramWithdrawalEligibilitySuccessAction(result)),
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
            switchMap(starter => this.frontdeskService.startProgramWithdrawalTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['frontdesk/program-withdrawal-tasks', success.result]);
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
            switchMap(action => this.frontdeskService.completeProgramWithdrawalTask(action.taskId)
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

    removeProgramWithdrawalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeProgramWithdrawalTaskAction),
            switchMap(action => this.frontdeskService.removeProgramWithdrawalTask(action.taskId, action.body)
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
            switchMap(action => this.frontdeskService.updateProgramWithdrawal(action)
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


    // related

    // documents
    findWithdrawalDocuments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findProgramWithdrawalDocumentsAction),
            switchMap(withdrawal =>
                this.frontdeskService.findWithdrawalDocuments(withdrawal)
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

    pickupWithdrawalDocument$ = createEffect(() =>
        this.action$.pipe(
            ofType(pickupProgramWithdrawalDocumentAction),
            switchMap(withdrawal => this.frontdeskService.pickupWithdrawalDocuments(withdrawal)
                .pipe(
                    concatMap(success => [
                        pickupProgramWithdrawalDocumentSuccessAction(success),
                    ]),
                    withLatestFrom(this.store.pipe(select(selectProgramWithdrawal))),
                    concatMap(([action, withdrawal]: [TypedAction<any>, ProgramWithdrawal]) => [
                        findProgramWithdrawalByReferenceNoAction({referenceNo: withdrawal.referenceNo})
                    ]),
                    catchError(error => of(pickupProgramWithdrawalDocumentErrorAction(error)))
                )
            ),
        ));


    // document checklists
    findWithdrawalDocumentChecklists$ = createEffect(() =>
        this.action$.pipe(
            ofType(findProgramWithdrawalDocumentChecklistsAction),
            switchMap(withdrawal =>
                this.frontdeskService.findWithdrawalDocumentChecklists(withdrawal)
                    .pipe(
                        map(result => findProgramWithdrawalDocumentChecklistsSuccessAction({checklists: result})),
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
