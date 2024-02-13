import {catchError, concatMap, map, mergeMap, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {Action, select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {RegistryService} from '@app/services/registry.service';
import {ContributorRevision} from '@app/shared/models/contributor-revision.model';
import {
    selectContributorRevision
} from '@app/registry/contributor-revisions/store/contributor-revision.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/state/toast.action';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {TypedAction} from "@ngrx/store/src/models";
import {
    addContributorRevisionItemAction,
    addContributorRevisionItemErrorAction,
    addContributorRevisionItemSuccessAction,
    claimContributorRevisionTaskAction,
    claimContributorRevisionTaskSuccessAction,
    completeContributorRevisionTaskAction,
    completeContributorRevisionTaskSuccessAction,
    countAssignedContributorRevisionAction,
    countAssignedContributorRevisionSuccessAction,
    countPooledContributorRevisionAction,
    countPooledContributorRevisionSuccessAction,
    deleteContributorRevisionItemAction,
    deleteContributorRevisionItemErrorAction,
    deleteContributorRevisionItemSuccessAction,
    findAssignedContributorRevisionsAction,
    findAssignedContributorRevisionsSuccessAction,
    findContributorRevisionByReferenceNoAction,
    findContributorRevisionByReferenceNoErrorAction,
    findContributorRevisionByReferenceNoSuccessAction,
    findContributorRevisionItemsAction,
    findContributorRevisionItemsErrorAction,
    findContributorRevisionItemsSuccessAction,
    findContributorRevisionRecordByRecordIdAction,
    findContributorRevisionRecordByRecordIdSuccessAction,
    findContributorRevisionTaskByTaskIdAction,
    findContributorRevisionTaskByTaskIdSuccessAction,
    findPagedContributorRevisionsAction,
    findPagedContributorRevisionsSuccessAction,
    findPooledContributorRevisionsAction,
    findPooledContributorRevisionsSuccessAction,
    findRecordContributorRevisionsAction,
    findRecordContributorRevisionsSuccessAction,
    releaseContributorRevisionTaskAction,
    releaseContributorRevisionTaskSuccessAction,
    removeContributorRevisionTaskAction,
    removeContributorRevisionTaskSuccessAction,
    startContributorRevisionTaskAction,
    startContributorRevisionTaskSuccessAction,
    updateContributorRevisionAction,
    updateContributorRevisionItemAction,
    updateContributorRevisionItemErrorAction,
    updateContributorRevisionItemSuccessAction,
    updateContributorRevisionSuccessAction
} from "@app/registry/contributor-revisions/store/contributor-revision.action";

@Injectable()
export class ContributorRevisionEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private registryService: RegistryService) {
    }

    findContributorRevisionByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorRevisionByReferenceNoAction),
            switchMap(action => this.registryService.findContributorRevisionByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findContributorRevisionByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findContributorRevisionByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedContributorRevisionTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedContributorRevisionsAction),
            switchMap(action => this.registryService.findAssignedContributorRevisions(action.filter, action.page)
                .pipe(
                    map(result => findAssignedContributorRevisionsSuccessAction(result)),
                    catchError(err => of(
                        findContributorRevisionByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledContributorRevisionTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledContributorRevisionsAction),
            switchMap(action => this.registryService.findPooledContributorRevisions(action.filter, action.page)
                .pipe(
                    map(result => findPooledContributorRevisionsSuccessAction(result)),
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

    findContributorRevisionTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorRevisionTaskByTaskIdAction),
            switchMap(action => this.registryService.findContributorRevisionTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findContributorRevisionTaskByTaskIdSuccessAction(task)),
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

    findContributorRevisionRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorRevisionRecordByRecordIdAction),
            switchMap(action =>
                this.registryService.findContributorRevisionRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findContributorRevisionRecordByRecordIdSuccessAction(record)),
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

    findRecordContributorRevisions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordContributorRevisionsAction),
            switchMap(action =>
                this.registryService.findRecordContributorRevisions(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordContributorRevisionsSuccessAction(result)),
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

    findPagedContributorRevisions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributorRevisionsAction),
            switchMap(action =>
                this.registryService.findPagedContributorRevisions(action.filter, action.page)
                    .pipe(
                        map(result => findPagedContributorRevisionsSuccessAction(result)),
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

    startContributorRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startContributorRevisionTaskAction),
            switchMap(action => this.registryService.startContributorRevisionTask(action)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['registry/contributor-revisions/workflow/task', success.result]);
                        return startContributorRevisionTaskSuccessAction(success);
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


    completeContributorRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeContributorRevisionTaskAction),
            switchMap(action => this.registryService.completeContributorRevisionTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['registry/contributor-revisions/assigned']);
                        return completeContributorRevisionTaskSuccessAction(success);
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


    claimContributorRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimContributorRevisionTaskAction),
            switchMap(action =>
                this.registryService.claimContributorRevisionTask(action.taskIds)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['registry/contributor-revision-tasks/assigned']);
                            return claimContributorRevisionTaskSuccessAction(success);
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

    releaseContributorRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseContributorRevisionTaskAction),
            switchMap(action =>
                this.registryService.releaseContributorRevisionTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['registry/contributor-revision-tasks/assigned']);
                            return releaseContributorRevisionTaskSuccessAction(success);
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


    removeContributorRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeContributorRevisionTaskAction),
            switchMap(action => this.registryService.removeContributorRevisionTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['registry/contributor-revision-tasks/assigned']);
                        return removeContributorRevisionTaskSuccessAction(success);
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


    updateContributorRevision$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorRevisionAction),
            switchMap(revision => this.registryService.updateContributorRevision(revision)
                .pipe(
                    concatMap((revision: ContributorRevision) => [
                        updateContributorRevisionSuccessAction(revision)]),
                    withLatestFrom(this.store.pipe(select(selectContributorRevision))),
                    map((latest) => latest[1]),
                    map((request) => findContributorRevisionByReferenceNoAction({referenceNo: request.referenceNo})),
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


    countAssignedContributorRevisionTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedContributorRevisionAction),
        switchMap(action =>
            this.registryService.countAssignedContributorRevisionTask()
                .pipe(
                    map(result => countAssignedContributorRevisionSuccessAction({count: result})),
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

    countPooledContributorRevisionTask = createEffect(() => this.action$.pipe(
        ofType(countPooledContributorRevisionAction),
        switchMap(action =>
            this.registryService.countPooledContributorRevisionTask()
                .pipe(
                    map(result => countPooledContributorRevisionSuccessAction({count: result})),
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

    // items

    findContributorRevisionItems$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorRevisionItemsAction),
            switchMap(revision => this.registryService.findContributorRevisionItems(revision)
                .pipe(
                    map((result) => findContributorRevisionItemsSuccessAction({items: result})),
                    catchError(error => of(findContributorRevisionItemsErrorAction(error))))),
        ));


    addContributorRevisionItem$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributorRevisionItemAction),
            switchMap(action => this.registryService.addContributorRevisionItem(action.revision, action.item)
                .pipe(
                    map(success => addContributorRevisionItemSuccessAction(success)),
                    catchError(error => of(addContributorRevisionItemErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorRevision))),
            concatMap(([action, revision]: [TypedAction<any>, ContributorRevision]) => [
                findContributorRevisionByReferenceNoAction({referenceNo: revision.referenceNo})
            ])
        ));

    updateContributorRevisionItem$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorRevisionItemAction),
            switchMap(action => this.registryService.updateContributorRevisionItem(action.revision, action.item)
                .pipe(
                    map(success => updateContributorRevisionItemSuccessAction(success)),
                    catchError(error => of(updateContributorRevisionItemErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorRevision))),
            concatMap(([action, revision]: [TypedAction<any>, ContributorRevision]) => [
                findContributorRevisionByReferenceNoAction({referenceNo: revision.referenceNo})
            ])
        ));

    deleteContributorRevisionItem$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributorRevisionItemAction),
            switchMap(action => this.registryService.deleteContributorRevisionItem(action.revision, action.item)
                .pipe(
                    map(success => deleteContributorRevisionItemSuccessAction(success)),
                    catchError(error => of(deleteContributorRevisionItemErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorRevision))),
            concatMap(([action, revision]: [TypedAction<any>, ContributorRevision]) => [
                findContributorRevisionByReferenceNoAction({referenceNo: revision.referenceNo})
            ])
        ));
}
