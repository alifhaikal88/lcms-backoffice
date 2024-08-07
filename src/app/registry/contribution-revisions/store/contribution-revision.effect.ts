import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {RegistryService} from '@app/services/registry.service';
import {ContributionRevision} from '@app/shared/models/contribution-revision.model';
import {selectContributionRevision} from '@app/registry/contribution-revisions/store/contribution-revision.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    claimContributionRevisionTaskAction,
    claimContributionRevisionTaskSuccessAction,
    completeContributionRevisionTaskAction,
    completeContributionRevisionTaskSuccessAction,
    countContributionRevisionTaskAction,
    countContributionRevisionTaskSuccessAction,
    findArchivedContributionRevisionsAction,
    findArchivedContributionRevisionsSuccessAction,
    findAssignedContributionRevisionsAction,
    findAssignedContributionRevisionsSuccessAction,
    findContributionRevisionByReferenceNoAction,
    findContributionRevisionByReferenceNoErrorAction,
    findContributionRevisionByReferenceNoSuccessAction,
    findContributionRevisionRecordByRecordIdAction,
    findContributionRevisionRecordByRecordIdSuccessAction,
    findContributionRevisionTaskByTaskIdAction,
    findContributionRevisionTaskByTaskIdSuccessAction,
    findPagedContributionRevisionsAction,
    findPagedContributionRevisionsSuccessAction,
    findPooledContributionRevisionsAction,
    findPooledContributionRevisionsSuccessAction,
    releaseContributionRevisionTaskAction,
    releaseContributionRevisionTaskSuccessAction,
    removeContributionRevisionTaskAction,
    removeContributionRevisionTaskSuccessAction,
    startBundleContributionRevisionTaskAction,
    startBundleContributionRevisionTaskSuccessAction,
    startSingleContributionRevisionTaskAction,
    startSingleContributionRevisionTaskSuccessAction,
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
            switchMap(action => this.registryService.findAssignedContributionRevisions(action.filter, action.limit, action.page)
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
            switchMap(action => this.registryService.findPooledContributionRevisions(action.filter, action.limit, action.page)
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

    findArchivedContributionRevisions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findArchivedContributionRevisionsAction),
            switchMap(action =>
                this.registryService.findArchivedContributionRevisions(
                    action.filter,
                    action.fromDate,
                    action.toDate,
                    action.limit,
                    action.page,
                ).pipe(
                    map(result => findArchivedContributionRevisionsSuccessAction(result)),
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
                this.registryService.findPagedContributionRevisions(action.filter, action.limit, action.page)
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


    startSingleContributionRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startSingleContributionRevisionTaskAction),
            switchMap(action => this.registryService.startSingleContributionRevisionTask(action)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['registry/contribution-revisions/workflow/task', success.result]);
                        return startSingleContributionRevisionTaskSuccessAction(success);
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

    startBundleContributionRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startBundleContributionRevisionTaskAction),
            switchMap((action) => this.registryService.startBundleContributionRevisionTask(action.file)
                .pipe(
                    map((success) => {
                        this.router.navigate(['registry/contribution-revisions/workflow/task', success.result]);
                        return startBundleContributionRevisionTaskSuccessAction(success);
                    }),
                    catchError(err => of(
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                )))
    )

    completeContributionRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeContributionRevisionTaskAction),
            switchMap(action => this.registryService.completeContributionRevisionTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['registry/contribution-revisions/inbox/assigned']);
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
                            this.router.navigate(['registry/contribution-revision-tasks/inbox/assigned']);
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
                            this.router.navigate(['registry/contribution-revision-tasks/assigned']);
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
                        this.router.navigate(['registry/contribution-revision-tasks/assigned']);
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
                    concatMap((revision: ContributionRevision) => [
                        updateContributionRevisionSuccessAction(revision)]),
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


    countContributionRevisionTask = createEffect(() => this.action$.pipe(
            ofType(countContributionRevisionTaskAction),
            switchMap(action =>
                this.registryService.countContributionRevisionTask()
                    .pipe(
                        map(result => countContributionRevisionTaskSuccessAction(result)),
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
    // business


}
