import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {DividendService} from '@app/services/dividend.service';
import {DividendSimulation} from '@app/shared/models/dividend-simulation.model';
import {selectDividendSimulation} from '@app/dividend/dividend-simulations/store/dividend-simulation.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/state/toast.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {
    addDividendSimulationOptionAction,
    addDividendSimulationOptionErrorAction,
    addDividendSimulationOptionSuccessAction,
    claimDividendSimulationTaskAction,
    claimDividendSimulationTaskSuccessAction,
    completeDividendSimulationTaskAction,
    completeDividendSimulationTaskSuccessAction,
    countAssignedDividendSimulationAction,
    countAssignedDividendSimulationSuccessAction,
    countPooledDividendSimulationAction,
    countPooledDividendSimulationSuccessAction,
    deleteDividendSimulationOptionAction, deleteDividendSimulationOptionErrorAction,
    deleteDividendSimulationOptionSuccessAction,
    findAssignedDividendSimulationsAction,
    findAssignedDividendSimulationsSuccessAction,
    findDividendSimulationByReferenceNoAction,
    findDividendSimulationByReferenceNoErrorAction,
    findDividendSimulationByReferenceNoSuccessAction,
    findDividendSimulationOptionsAction,
    findDividendSimulationOptionsErrorAction,
    findDividendSimulationOptionsSuccessAction,
    findDividendSimulationRecordByRecordIdAction,
    findDividendSimulationRecordByRecordIdSuccessAction,
    findDividendSimulationTaskByTaskIdAction,
    findDividendSimulationTaskByTaskIdSuccessAction,
    findPagedDividendSimulationsAction,
    findPagedDividendSimulationsSuccessAction,
    findPooledDividendSimulationsAction,
    findPooledDividendSimulationsSuccessAction,
    findRecordDividendSimulationsAction,
    findRecordDividendSimulationsSuccessAction,
    releaseDividendSimulationTaskAction,
    releaseDividendSimulationTaskSuccessAction,
    removeDividendSimulationTaskAction,
    removeDividendSimulationTaskSuccessAction,
    startDividendSimulationTaskAction,
    startDividendSimulationTaskSuccessAction,
    updateDividendSimulationAction,
    updateDividendSimulationOptionAction,
    updateDividendSimulationOptionErrorAction,
    updateDividendSimulationOptionSuccessAction,
    updateDividendSimulationSuccessAction
} from "@app/dividend/dividend-simulations/store/dividend-simulation.action";

@Injectable()
export class DividendSimulationEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private dividendService: DividendService) {
    }

    findDividendSimulationByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDividendSimulationByReferenceNoAction),
            switchMap(action => this.dividendService.findDividendSimulationByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findDividendSimulationByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findDividendSimulationByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedDividendSimulationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedDividendSimulationsAction),
            switchMap(action => this.dividendService.findAssignedDividendSimulations(action.filter, action.page)
                .pipe(
                    map(result => findAssignedDividendSimulationsSuccessAction(result)),
                    catchError(err => of(
                        findDividendSimulationByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledDividendSimulationTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledDividendSimulationsAction),
            switchMap(action => this.dividendService.findPooledDividendSimulations(action.filter, action.page)
                .pipe(
                    map(result => findPooledDividendSimulationsSuccessAction(result)),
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

    findDividendSimulationTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findDividendSimulationTaskByTaskIdAction),
            switchMap(action => this.dividendService.findDividendSimulationTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findDividendSimulationTaskByTaskIdSuccessAction(task)),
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

    findDividendSimulationRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findDividendSimulationRecordByRecordIdAction),
            switchMap(action =>
                this.dividendService.findDividendSimulationRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findDividendSimulationRecordByRecordIdSuccessAction(record)),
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

    findRecordDividendSimulations$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordDividendSimulationsAction),
            switchMap(action =>
                this.dividendService.findRecordDividendSimulations(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordDividendSimulationsSuccessAction(result)),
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

    findPagedDividendSimulations$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedDividendSimulationsAction),
            switchMap(action =>
                this.dividendService.findPagedDividendSimulations(action.filter, action.page)
                    .pipe(
                        map(result => findPagedDividendSimulationsSuccessAction(result)),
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


    startDividendSimulationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startDividendSimulationTaskAction),
            switchMap(starter => this.dividendService.startDividendSimulationTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['dividend/dividend-simulations/workflow/task', success.result]);
                        // this.router.navigate(['dividend/dividend-simulations/inbox/assigned', success.result]);
                        return startDividendSimulationTaskSuccessAction(success);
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


    completeDividendSimulationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeDividendSimulationTaskAction),
            switchMap(action => this.dividendService.completeDividendSimulationTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['dividend/dividend-simulations/inbox/assigned']);
                        return completeDividendSimulationTaskSuccessAction(success);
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


    claimDividendSimulationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimDividendSimulationTaskAction),
            switchMap(action =>
                this.dividendService.claimDividendSimulationTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['dividend/dividend-simulations/inbox/assigned']);
                            return claimDividendSimulationTaskSuccessAction(success);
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

    releaseDividendSimulationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseDividendSimulationTaskAction),
            switchMap(action =>
                this.dividendService.releaseDividendSimulationTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['dividend/mnthly-closings/inbox/assigned']);
                            return releaseDividendSimulationTaskSuccessAction(success);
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


    removeDividendSimulationTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeDividendSimulationTaskAction),
            switchMap(action => this.dividendService.removeDividendSimulationTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['dividend/mnthly-closings/inbox/assigned']);
                        return removeDividendSimulationTaskSuccessAction(success);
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


    updateDividendSimulation$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateDividendSimulationAction),
            switchMap(action => this.dividendService.updateDividendSimulation(action)
                .pipe(
                    concatMap((simulation: DividendSimulation) => [
                        updateDividendSimulationSuccessAction(simulation)]),
                    withLatestFrom(this.store.pipe(select(selectDividendSimulation))),
                    concatMap(([action, simulation]: [TypedAction<any>, DividendSimulation]) => [
                        findDividendSimulationByReferenceNoAction({referenceNo: simulation.referenceNo})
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


    countAssignedDividendSimulationTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedDividendSimulationAction),
        switchMap(action =>
            this.dividendService.countAssignedDividendSimulationTask()
                .pipe(
                    map(result => countAssignedDividendSimulationSuccessAction({count: result})),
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

    countPooledDividendSimulationTask = createEffect(() => this.action$.pipe(
        ofType(countPooledDividendSimulationAction),
        switchMap(() =>
            this.dividendService.countPooledDividendSimulationTask()
                .pipe(
                    map(result => countPooledDividendSimulationSuccessAction({count: result})),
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

    // options
    findDividendSimulationOptions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDividendSimulationOptionsAction),
            switchMap(simulation => this.dividendService.findDividendSimulationOptions(simulation)
                .pipe(
                    map((result) => findDividendSimulationOptionsSuccessAction({options: result})),
                    catchError(error => of(findDividendSimulationOptionsErrorAction(error))))),
        ));


    addDividendSimulationOption$ = createEffect(() =>
        this.action$.pipe(
            ofType(addDividendSimulationOptionAction),
            switchMap(action => this.dividendService.addDividendSimulationOption(action.simulation, action.option)
                .pipe(
                    map(success => addDividendSimulationOptionSuccessAction(success)),
                    catchError(error => of(addDividendSimulationOptionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectDividendSimulation))),
            concatMap(([action, simulation]: [TypedAction<any>, DividendSimulation]) => [
                findDividendSimulationByReferenceNoAction({referenceNo: simulation.referenceNo})
            ])
        ));

    updateDividendSimulationOption$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateDividendSimulationOptionAction),
            switchMap(action => this.dividendService.updateDividendSimulationOption(action.simulation, action.option)
                .pipe(
                    map(success => updateDividendSimulationOptionSuccessAction(success)),
                    catchError(error => of(updateDividendSimulationOptionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectDividendSimulation))),
            concatMap(([action, simulation]: [TypedAction<any>, DividendSimulation]) => [
                findDividendSimulationByReferenceNoAction({referenceNo: simulation.referenceNo})
            ])
        ));

    deleteDividendSimulationOption$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteDividendSimulationOptionAction),
            switchMap(action => this.dividendService.deleteDividendSimulationOption(action.simulation, action.option)
                .pipe(
                    map(success => deleteDividendSimulationOptionSuccessAction(success)),
                    catchError(error => of(deleteDividendSimulationOptionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectDividendSimulation))),
            concatMap(([action, simulation]: [TypedAction<any>, DividendSimulation]) => [
                findDividendSimulationByReferenceNoAction({referenceNo: simulation.referenceNo})
            ])
        ));

}
