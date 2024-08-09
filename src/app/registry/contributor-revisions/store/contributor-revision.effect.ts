import {catchError, concatMap, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {RegistryService} from '@app/services/registry.service';
import {ContributorRevision, ContributorRevisionTaskSummary} from '@app/shared/models/contributor-revision.model';
import {
    selectContributorRevision,
    selectContributorRevisionTask
} from '@app/registry/contributor-revisions/store/contributor-revision.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {
    claimContributorRevisionTaskAction,
    claimContributorRevisionTaskSuccessAction,
    completeContributorRevisionTaskAction,
    completeContributorRevisionTaskSuccessAction,
    countContributorRevisionTaskAction,
    countContributorRevisionTaskSuccessAction,
    findArchivedContributorRevisionsAction,
    findArchivedContributorRevisionsSuccessAction,
    findAssignedContributorRevisionsAction,
    findAssignedContributorRevisionsSuccessAction,
    findContributorRevisionByReferenceNoAction,
    findContributorRevisionByReferenceNoErrorAction,
    findContributorRevisionByReferenceNoSuccessAction,
    findContributorRevisionRecordByRecordIdAction,
    findContributorRevisionRecordByRecordIdSuccessAction,
    findContributorRevisionTaskByTaskIdAction,
    findContributorRevisionTaskByTaskIdSuccessAction,
    findPagedContributorRevisionsAction,
    findPagedContributorRevisionsSuccessAction,
    findPooledContributorRevisionsAction,
    findPooledContributorRevisionsSuccessAction,
    releaseContributorRevisionTaskAction,
    releaseContributorRevisionTaskSuccessAction,
    removeContributorRevisionTaskAction,
    removeContributorRevisionTaskSuccessAction,
    startSingleContributorRevisionTaskAction,
    startContributorRevisionTaskSuccessAction,
    updateContributorRevisionAction,
    updateContributorRevisionSuccessAction,
    startBundleContributorRevisionTaskAction,
    startBundleContributorRevisionTaskSuccessAction,
    downloadContributorRevisionTemplateAction,
    downloadContributorRevisionTemplateSuccessAction,
    downloadContributorRevisionErrorAction,
    findContributorRevisionTransactionsAction,
    findContributorRevisionTransactionsSuccessAction,
    findContributorRevisionTransactionsErrorAction,
    addContributorRevisionTransactionAction,
    addContributorRevisionTransactionSuccessAction,
    addContributorRevisionTransactionErrorAction,
    updateContributorRevisionTransactionAction,
    updateContributorRevisionTransactionSuccessAction,
    updateContributorRevisionTransactionErrorAction,
    deleteContributorRevisionTransactionAction,
    deleteContributorRevisionTransactionSuccessAction, deleteContributorRevisionTransactionErrorAction
} from "@app/registry/contributor-revisions/store/contributor-revision.action";
import {TypedAction} from "@ngrx/store/src/models";
import {Payment} from "@app/shared/models/payment.model";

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
            switchMap(action => this.registryService.findAssignedContributorRevisions(action.filter, action.limit, action.page)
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
            switchMap(action => this.registryService.findPooledContributorRevisions(action.filter, action.limit, action.page)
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

    findArchivedContributorRevisions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findArchivedContributorRevisionsAction),
            switchMap(action =>
                this.registryService.findArchivedContributorRevisions(
                    action.filter,
                    action.fromDate,
                    action.toDate,
                    action.limit,
                    action.page,
                ).pipe(
                    map(result => findArchivedContributorRevisionsSuccessAction(result)),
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
                this.registryService.findPagedContributorRevisions(action.filter, action.limit, action.page)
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

    startSingleContributorRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startSingleContributorRevisionTaskAction),
            switchMap(action => this.registryService.startSingleContributorRevisionTask(action)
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


    startBundleContributorRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startBundleContributorRevisionTaskAction),
            switchMap((action) => this.registryService.startBundleContributorRevisionTask(action)
                .pipe(
                    map((success) => {
                        this.router.navigate(['registry/contributor-revisions/inbox/assigned']);
                        return startBundleContributorRevisionTaskSuccessAction(success);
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

    completeContributorRevisionTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeContributorRevisionTaskAction),
            switchMap(action => this.registryService.completeContributorRevisionTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['registry/contributor-revisions/inbox/assigned']);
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
                this.registryService.claimContributorRevisionTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['registry/contributor-revisions/inbox/assigned']);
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
                            this.router.navigate(['registry/contributor-revisions/inbox/assigned']);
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
                        this.router.navigate(['registry/contributor-revisions/inbox/assigned']);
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
        )
    );


    countContributorRevisionTask = createEffect(() => this.action$.pipe(
            ofType(countContributorRevisionTaskAction),
            switchMap(action =>
                this.registryService.countContributorRevisionTask()
                    .pipe(
                        map(result => countContributorRevisionTaskSuccessAction(result)),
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


    // transactions
    findContributorRevisionTransactions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorRevisionTransactionsAction),
            switchMap(payment => this.registryService.findContributorRevisionTransactions(payment)
                .pipe(
                    map((result) => findContributorRevisionTransactionsSuccessAction({transactions: result})),
                    catchError(error => of(findContributorRevisionTransactionsErrorAction(error))))),
        ));


    addContributorRevisionTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributorRevisionTransactionAction),
            switchMap(action => this.registryService.addContributorRevisionTransaction(action.revision, action.transaction)
                .pipe(
                    map(success => addContributorRevisionTransactionSuccessAction(success)),
                    catchError(error => of(addContributorRevisionTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorRevisionTask))),
            concatMap(([action, task]: [TypedAction<any>, ContributorRevisionTaskSummary]) => [
                findContributorRevisionTransactionsAction(task.document)
            ])
        ));

    updateContributorRevisionTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorRevisionTransactionAction),
            switchMap(action => this.registryService.updateContributorRevisionTransaction(action.revision, action.transaction)
                .pipe(
                    map(success => updateContributorRevisionTransactionSuccessAction(success)),
                    catchError(error => of(updateContributorRevisionTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorRevision))),
            concatMap(([action, revision]: [TypedAction<any>, ContributorRevision]) => [
                findContributorRevisionByReferenceNoAction({referenceNo: revision.referenceNo})
            ])
        ));

    deleteContributorRevisionTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributorRevisionTransactionAction),
            switchMap(action => this.registryService.deleteContributorRevisionTransaction(action.revision, action.transaction)
                .pipe(
                    map(success => deleteContributorRevisionTransactionSuccessAction(success)),
                    catchError(error => of(deleteContributorRevisionTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorRevision))),
            concatMap(([action, revision]: [TypedAction<any>, ContributorRevision]) => [
                findContributorRevisionByReferenceNoAction({referenceNo: revision.referenceNo})
            ])
        ));


    // business

    downloadContributorRevisionsAsXls$ = createEffect(() =>
        this.action$.pipe(
            ofType(downloadContributorRevisionTemplateAction),
            switchMap(submission =>
                this.registryService.downloadContributorRevisionTemplate()
                    .pipe(
                        tap((data: ArrayBuffer) => {
                            const blob = new Blob([data], {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
                            const url = window.URL.createObjectURL(blob);
                            const link = document.createElement('a');
                            link.href = url;
                            link.download = 'contributor_revision_template.xls';
                            link.click();
                            window.URL.revokeObjectURL(url);
                        }),
                        map(success => downloadContributorRevisionTemplateSuccessAction({
                            message: '',
                            status: '',
                            result: ''
                        })),
                        catchError(err => of(downloadContributorRevisionErrorAction(err)))
                    )
            )
        )
    )

}
