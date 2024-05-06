import {catchError, concatMap, delay, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {DividendService} from '@app/services/dividend.service';
import {DividendCalculation} from '@app/shared/models/dividend-calculation.model';
import {selectDividendCalculation} from '@app/dividend/dividend-calculations/store/dividend-calculation.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {
    addDividendCalculationOptionAction,
    addDividendCalculationOptionErrorAction,
    addDividendCalculationOptionSuccessAction,
    claimDividendCalculationTaskAction,
    claimDividendCalculationTaskSuccessAction,
    completeDividendCalculationTaskAction,
    completeDividendCalculationTaskSuccessAction,
    countDividendCalculationTaskAction,
    countDividendCalculationTaskSuccessAction,
    deleteDividendCalculationOptionAction,
    deleteDividendCalculationOptionErrorAction,
    deleteDividendCalculationOptionSuccessAction,
    findArchivedDividendCalculationsAction,
    findArchivedDividendCalculationsSuccessAction,
    findAssignedDividendCalculationsAction,
    findAssignedDividendCalculationsSuccessAction,
    findDividendCalculationByReferenceNoAction,
    findDividendCalculationByReferenceNoErrorAction,
    findDividendCalculationByReferenceNoSuccessAction,
    findDividendCalculationCandidatesAction,
    findDividendCalculationCandidatesErrorAction,
    findDividendCalculationCandidatesSuccessAction,
    findDividendCalculationCandidateSummariesAction,
    findDividendCalculationCandidateSummariesErrorAction,
    findDividendCalculationCandidateSummariesSuccessAction,
    findDividendCalculationOptionsAction,
    findDividendCalculationOptionsErrorAction,
    findDividendCalculationOptionsSuccessAction,
    findDividendCalculationPayoutSummariesAction,
    findDividendCalculationPayoutSummariesErrorAction,
    findDividendCalculationPayoutSummariesSuccessAction,
    findDividendCalculationRecordByRecordIdAction,
    findDividendCalculationRecordByRecordIdSuccessAction,
    findDividendCalculationTaskByTaskIdAction,
    findDividendCalculationTaskByTaskIdSuccessAction,
    findPagedDividendCalculationsAction,
    findPagedDividendCalculationsSuccessAction,
    findPooledDividendCalculationsAction,
    findPooledDividendCalculationsSuccessAction,
    navigateToAssignedInboxAction,
    navigateToPooledInboxAction,
    releaseDividendCalculationTaskAction,
    releaseDividendCalculationTaskSuccessAction,
    removeDividendCalculationTaskAction,
    removeDividendCalculationTaskSuccessAction,
    runDividendCalculationOptionAction,
    runDividendCalculationOptionErrorAction,
    runDividendCalculationOptionSuccessAction,
    selectDividendCalculationOptionAction,
    selectDividendCalculationOptionErrorAction,
    selectDividendCalculationOptionSuccessAction,
    startDividendCalculationTaskAction,
    startDividendCalculationTaskSuccessAction,
    updateDividendCalculationAction,
    updateDividendCalculationOptionAction,
    updateDividendCalculationOptionErrorAction,
    updateDividendCalculationOptionSuccessAction,
    updateDividendCalculationSuccessAction
} from "@app/dividend/dividend-calculations/store/dividend-calculation.action";
import {ToastService} from "@app/services/toast.service";

@Injectable()
export class DividendCalculationEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private dividendService: DividendService,
                private toastService: ToastService) {
    }

    findDividendCalculationByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDividendCalculationByReferenceNoAction),
            switchMap(action => this.dividendService.findDividendCalculationByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findDividendCalculationByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findDividendCalculationByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedDividendCalculationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedDividendCalculationsAction),
            switchMap(action => this.dividendService.findAssignedDividendCalculations(action.filter, action.page)
                .pipe(
                    map(result => findAssignedDividendCalculationsSuccessAction(result)),
                    catchError(err => of(
                        findDividendCalculationByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledDividendCalculationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledDividendCalculationsAction),
            switchMap(action => this.dividendService.findPooledDividendCalculations(action.filter, action.page)
                .pipe(
                    map(result => findPooledDividendCalculationsSuccessAction(result)),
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

    findArchivedDividendCalculations$ = createEffect(() =>
        this.action$.pipe(
            ofType(findArchivedDividendCalculationsAction),
            switchMap(action =>
                this.dividendService.findArchivedDividendCalculations(
                    action.filter,
                    action.fromDate,
                    action.toDate,
                    action.flowState,
                    action.page,
                ).pipe(
                    map(result => findArchivedDividendCalculationsSuccessAction(result)),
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
    );

    findDividendCalculationTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findDividendCalculationTaskByTaskIdAction),
            switchMap(action => this.dividendService.findDividendCalculationTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findDividendCalculationTaskByTaskIdSuccessAction(task)),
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

    findDividendCalculationRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findDividendCalculationRecordByRecordIdAction),
            switchMap(action =>
                this.dividendService.findDividendCalculationRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findDividendCalculationRecordByRecordIdSuccessAction(record)),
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

    findPagedDividendCalculations$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedDividendCalculationsAction),
            switchMap(action =>
                this.dividendService.findPagedDividendCalculations(action.filter, action.page)
                    .pipe(
                        map(result => findPagedDividendCalculationsSuccessAction(result)),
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


    startDividendCalculationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startDividendCalculationTaskAction),
            switchMap(starter => this.dividendService.startDividendCalculationTask(starter)
                .pipe(
                    concatMap((success: ApplicationSuccess) => [
                        startDividendCalculationTaskSuccessAction(success),
                        navigateToAssignedInboxAction()
                    ]),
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


    completeDividendCalculationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeDividendCalculationTaskAction),
            switchMap(action => this.dividendService.completeDividendCalculationTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['dividend/dividend-calculations/inbox/assigned']);
                        return completeDividendCalculationTaskSuccessAction(success);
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


    claimDividendCalculationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimDividendCalculationTaskAction),
            switchMap(action =>
                this.dividendService.claimDividendCalculationTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['dividend/dividend-calculations/inbox/assigned']);
                            return claimDividendCalculationTaskSuccessAction(success);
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

    releaseDividendCalculationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseDividendCalculationTaskAction),
            switchMap(action =>
                this.dividendService.releaseDividendCalculationTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['dividend/mnthly-closings/inbox/assigned']);
                            return releaseDividendCalculationTaskSuccessAction(success);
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


    removeDividendCalculationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeDividendCalculationTaskAction),
            switchMap(action => this.dividendService.removeDividendCalculationTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['dividend/mnthly-closings/inbox/assigned']);
                        return removeDividendCalculationTaskSuccessAction(success);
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


    updateDividendCalculation$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateDividendCalculationAction),
            switchMap(action => this.dividendService.updateDividendCalculation(action)
                .pipe(
                    concatMap((calculation: DividendCalculation) => [
                        updateDividendCalculationSuccessAction(calculation)]),
                    withLatestFrom(this.store.pipe(select(selectDividendCalculation))),
                    concatMap(([action, calculation]: [TypedAction<any>, DividendCalculation]) => [
                        findDividendCalculationByReferenceNoAction({referenceNo: calculation.referenceNo})
                    ]),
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


    countDividendCalculationTask = createEffect(() => this.action$.pipe(
            ofType(countDividendCalculationTaskAction),
            switchMap(action =>
                this.dividendService.countDividendCalculationTask()
                    .pipe(
                        map(result => countDividendCalculationTaskSuccessAction(result)),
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
    );


    // candidates
    findDividendCalculationCandidates$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDividendCalculationCandidatesAction),
            switchMap(calculation => this.dividendService.findDividendCalculationCandidates(calculation)
                .pipe(
                    map((result) => findDividendCalculationCandidatesSuccessAction({candidates: result})),
                    catchError(error => of(findDividendCalculationCandidatesErrorAction(error))))),
        ));

    // candidate summaries
    findDividendCalculationCandidateSummaries$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDividendCalculationCandidateSummariesAction),
            switchMap(calculation => this.dividendService.findDividendCalculationCandidateSummaries(calculation)
                .pipe(
                    map((result) => findDividendCalculationCandidateSummariesSuccessAction({summaries: result})),
                    catchError(error => of(findDividendCalculationCandidateSummariesErrorAction(error))))),
        ));

    // payout summaries
    findDividendCalculationPayoutSummaries$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDividendCalculationPayoutSummariesAction),
            switchMap(calculation => this.dividendService.findDividendCalculationPayoutSummaries(calculation)
                .pipe(
                    map((result) => findDividendCalculationPayoutSummariesSuccessAction({summaries: result})),
                    catchError(error => of(findDividendCalculationPayoutSummariesErrorAction(error))))),
        ));


    // options
    findDividendCalculationOptions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDividendCalculationOptionsAction),
            switchMap(calculation => this.dividendService.findDividendCalculationOptions(calculation)
                .pipe(
                    map((result) => findDividendCalculationOptionsSuccessAction({options: result})),
                    catchError(error => of(findDividendCalculationOptionsErrorAction(error))))),
        ));


    addDividendCalculationOption$ = createEffect(() =>
        this.action$.pipe(
            ofType(addDividendCalculationOptionAction),
            switchMap(action => this.dividendService.addDividendCalculationOption(action.calculation, action.option)
                .pipe(
                    map(success => addDividendCalculationOptionSuccessAction(success)),
                    catchError(error => of(addDividendCalculationOptionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectDividendCalculation))),
            concatMap(([action, calculation]: [TypedAction<any>, DividendCalculation]) => [
                findDividendCalculationByReferenceNoAction({referenceNo: calculation.referenceNo})
            ])
        ));

    updateDividendCalculationOption$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateDividendCalculationOptionAction),
            switchMap(action => this.dividendService.updateDividendCalculationOption(action.calculation, action.option)
                .pipe(
                    map(success => updateDividendCalculationOptionSuccessAction(success)),
                    catchError(error => of(updateDividendCalculationOptionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectDividendCalculation))),
            concatMap(([action, calculation]: [TypedAction<any>, DividendCalculation]) => [
                findDividendCalculationByReferenceNoAction({referenceNo: calculation.referenceNo})
            ])
        ));

    deleteDividendCalculationOption$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteDividendCalculationOptionAction),
            switchMap(action => this.dividendService.deleteDividendCalculationOption(action.calculation, action.option)
                .pipe(
                    map(success => deleteDividendCalculationOptionSuccessAction(success)),
                    catchError(error => of(deleteDividendCalculationOptionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectDividendCalculation))),
            concatMap(([action, calculation]: [TypedAction<any>, DividendCalculation]) => [
                findDividendCalculationByReferenceNoAction({referenceNo: calculation.referenceNo})
            ])
        ));

    runDividendCalculationOption$ = createEffect(() =>
        this.action$.pipe(
            ofType(runDividendCalculationOptionAction),
            switchMap(action => this.dividendService.runDividendCalculationOption(action.calculation, action.option)
                .pipe(
                    map(success => runDividendCalculationOptionSuccessAction(success)),
                    catchError(error => of(runDividendCalculationOptionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectDividendCalculation))),
            concatMap(([action, calculation]: [TypedAction<any>, DividendCalculation]) => [
                findDividendCalculationByReferenceNoAction({referenceNo: calculation.referenceNo}),
                findDividendCalculationOptionsAction(calculation)
            ])
        ));

    selectDividendCalculationOption$ = createEffect(() =>
        this.action$.pipe(
            ofType(selectDividendCalculationOptionAction),
            switchMap(action => this.dividendService.selectDividendCalculationOption(action.calculation, action.option)
                .pipe(
                    map(success => selectDividendCalculationOptionSuccessAction(success)),
                    catchError(error => of(selectDividendCalculationOptionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectDividendCalculation))),
            concatMap(([action, calculation]: [TypedAction<any>, DividendCalculation]) => [
                findDividendCalculationByReferenceNoAction({referenceNo: calculation.referenceNo}),
                findDividendCalculationOptionsAction(calculation)
            ])
        ));


    // navigate
    navigateToAssignedInbox$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToAssignedInboxAction),
                tap(() => this.router.navigate(['/dividend/dividend-calculations/inbox/assigned']))
            ),
        {dispatch: false}
    );
    navigateToPooledInbox$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToPooledInboxAction),
                tap(() => this.router.navigate(['/dividend/dividend-calculations/inbox/pooled']))
            ),
        {dispatch: false}
    );

    // success toast
    showSuccessToast$ = createEffect(() =>
            this.action$.pipe(
                ofType(
                    startDividendCalculationTaskSuccessAction,
                    completeDividendCalculationTaskSuccessAction,
                    claimDividendCalculationTaskSuccessAction,
                    releaseDividendCalculationTaskSuccessAction),
                delay(500),
                tap((action) => {
                    this.toastService.showSuccess('Success', action.message);
                })
            ),
        {dispatch: false}
    );

}
