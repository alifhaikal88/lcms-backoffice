import {catchError, concatMap, map, mergeMap, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {Action, select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {RegistryService} from '@app/services/registry.service';
import {ContributionRevision} from '@app/shared/models/contribution-revision.model';
import {
    selectContributionRevision
} from '@app/registry/contribution-revisions/store/contribution-revision.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/state/toast.action';
import {
    claimContributionRevisionTaskAction,
    claimContributionRevisionTaskSuccessAction,
    completeContributionRevisionTaskAction,
    completeContributionRevisionTaskSuccessAction,
    countAssignedContributionRevisionAction,
    countAssignedContributionRevisionSuccessAction,
    countPooledContributionRevisionAction,
    countPooledContributionRevisionSuccessAction,
    findAssignedContributionRevisionsAction,
    findAssignedContributionRevisionsSuccessAction,
    findPagedContributionRevisionsAction,
    findPagedContributionRevisionsSuccessAction,
    findPooledContributionRevisionsAction,
    findPooledContributionRevisionsSuccessAction,
    findRecordContributionRevisionsAction,
    findRecordContributionRevisionsSuccessAction,
    findContributionRevisionByReferenceNoAction,
    findContributionRevisionByReferenceNoErrorAction,
    findContributionRevisionByReferenceNoSuccessAction,
    findContributionRevisionRecordByRecordIdAction,
    findContributionRevisionRecordByRecordIdSuccessAction,
    findContributionRevisionTaskByTaskIdAction,
    findContributionRevisionTaskByTaskIdSuccessAction,
    releaseContributionRevisionTaskAction,
    releaseContributionRevisionTaskSuccessAction,
    removeContributionRevisionTaskAction,
    removeContributionRevisionTaskSuccessAction,
    startContributionRevisionTaskAction,
    startContributionRevisionTaskSuccessAction,
    updateContributionRevisionAction,
    updateContributionRevisionSuccessAction,
} from '@app/registry/contribution-revisions/store/contribution-revision.action';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class ContributionRevisionEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private registryService: RegistryService) {
    }

    findContributionRevisionByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionRevisionByReferenceNoAction),
            switchMap(action => this.registryService.findContributionRevisionByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findContributionRevisionByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findContributionRevisionByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedContributionRevisionTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedContributionRevisionsAction),
            switchMap(action => this.registryService.findAssignedContributionRevisions(action.filter, action.page)
                .pipe(
                    map(result => findAssignedContributionRevisionsSuccessAction(result)),
                    catchError(err => of(
                        findContributionRevisionByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledContributionRevisionTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledContributionRevisionsAction),
            switchMap(action => this.registryService.findPooledContributionRevisions(action.filter, action.page)
                .pipe(
                    map(result => findPooledContributionRevisionsSuccessAction(result)),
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

    findContributionRevisionTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionRevisionTaskByTaskIdAction),
            switchMap(action => this.registryService.findContributionRevisionTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findContributionRevisionTaskByTaskIdSuccessAction(task)),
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

    findContributionRevisionRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionRevisionRecordByRecordIdAction),
            switchMap(action =>
                this.registryService.findContributionRevisionRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findContributionRevisionRecordByRecordIdSuccessAction(record)),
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

    findRecordContributionRevisions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordContributionRevisionsAction),
            switchMap(action =>
                this.registryService.findRecordContributionRevisions(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordContributionRevisionsSuccessAction(result)),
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

    findPagedContributionRevisions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributionRevisionsAction),
            switchMap(action =>
                this.registryService.findPagedContributionRevisions(action.filter, action.page)
                    .pipe(
                        map(result => findPagedContributionRevisionsSuccessAction(result)),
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


    startContributionRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startContributionRevisionTaskAction),
            switchMap(action => this.registryService.startContributionRevisionTask(action)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['maintenance/contribution-revisions/assigned', success.result]);
                        return startContributionRevisionTaskSuccessAction(success);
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


    completeContributionRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeContributionRevisionTaskAction),
            switchMap(action => this.registryService.completeContributionRevisionTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['maintenance/contribution-revisions/assigned']);
                        return completeContributionRevisionTaskSuccessAction(success);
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


    claimContributionRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimContributionRevisionTaskAction),
            switchMap(action =>
                this.registryService.claimContributionRevisionTask(action.taskIds)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['maintenance/contribution-revision-tasks/assigned']);
                            return claimContributionRevisionTaskSuccessAction(success);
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

    releaseContributionRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseContributionRevisionTaskAction),
            switchMap(action =>
                this.registryService.releaseContributionRevisionTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['maintenance/contribution-revision-tasks/assigned']);
                            return releaseContributionRevisionTaskSuccessAction(success);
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


    removeContributionRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeContributionRevisionTaskAction),
            switchMap(action => this.registryService.removeContributionRevisionTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['maintenance/contribution-revision-tasks/assigned']);
                        return removeContributionRevisionTaskSuccessAction(success);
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


    updateContributionRevision$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributionRevisionAction),
            switchMap(action => this.registryService.updateContributionRevision(action)
                .pipe(
                    concatMap((wokOrderRequest: ContributionRevision) => [
                        updateContributionRevisionSuccessAction(wokOrderRequest)]),
                    withLatestFrom(this.store.pipe(select(selectContributionRevision))),
                    map((latest) => latest[1]),
                    map((request) => findContributionRevisionByReferenceNoAction({referenceNo: request.referenceNo})),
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


    countAssignedContributionRevisionTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedContributionRevisionAction),
        switchMap(action =>
            this.registryService.countAssignedContributionRevisionTask()
                .pipe(
                    map(result => countAssignedContributionRevisionSuccessAction({count: result})),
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

    countPooledContributionRevisionTask = createEffect(() => this.action$.pipe(
        ofType(countPooledContributionRevisionAction),
        switchMap(action =>
            this.registryService.countPooledContributionRevisionTask()
                .pipe(
                    map(result => countPooledContributionRevisionSuccessAction({count: result})),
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
