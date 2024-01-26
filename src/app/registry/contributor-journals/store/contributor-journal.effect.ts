import {catchError, concatMap, map, mergeMap, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, Effect, ofType} from '@ngrx/effects';
import {Action, select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {RegistryService} from '@app/services/registry.service';
import {ContributorJournal} from '@app/shared/models/contributor-journal.model';
import {
    selectContributorJournal
} from '@app/registry/contributor-journals/store/contributor-journal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/state/toast.action';
import {
    addContributorJournalEntryAction,
    addContributorJournalEntryErrorAction,
    addContributorJournalEntrySuccessAction,
    claimContributorJournalTaskAction,
    claimContributorJournalTaskSuccessAction,
    completeContributorJournalTaskAction,
    completeContributorJournalTaskSuccessAction,
    countAssignedContributorJournalAction,
    countAssignedContributorJournalSuccessAction,
    countPooledContributorJournalAction,
    countPooledContributorJournalSuccessAction,
    deleteContributorJournalEntryAction,
    deleteContributorJournalEntryErrorAction,
    deleteContributorJournalEntrySuccessAction,
    findAssignedContributorJournalsAction,
    findAssignedContributorJournalsSuccessAction,
    findPagedContributorJournalsAction,
    findPagedContributorJournalsSuccessAction,
    findPooledContributorJournalsAction,
    findPooledContributorJournalsSuccessAction,
    findRecordContributorJournalsAction,
    findRecordContributorJournalsSuccessAction,
    findContributorJournalByReferenceNoAction,
    findContributorJournalByReferenceNoErrorAction,
    findContributorJournalByReferenceNoSuccessAction,
    findContributorJournalDocumentsAction,
    findContributorJournalDocumentsErrorAction,
    findContributorJournalDocumentsSuccessAction,
    findContributorJournalEntriesAction,
    findContributorJournalEntriesErrorAction,
    findContributorJournalEntriesSuccessAction,
    findContributorJournalPhotosAction,
    findContributorJournalPhotosErrorAction,
    findContributorJournalPhotosSuccessAction, findContributorJournalPlansAction,
    findContributorJournalPlansErrorAction, findContributorJournalPlansSuccessAction,
    findContributorJournalRecordByRecordIdAction,
    findContributorJournalRecordByRecordIdSuccessAction,
    findContributorJournalTaskByTaskIdAction,
    findContributorJournalTaskByTaskIdSuccessAction,
    findContributorJournalThreadsAction,
    findContributorJournalThreadsErrorAction,
    findContributorJournalThreadsSuccessAction,
    openContributorJournalAction,
    openContributorJournalSuccessAction,
    postContributorJournalThreadAction,
    postContributorJournalThreadSuccessAction,
    reassignContributorJournalAction,
    reassignContributorJournalSuccessAction,
    releaseContributorJournalTaskAction,
    releaseContributorJournalTaskSuccessAction,
    removeContributorJournalTaskAction,
    removeContributorJournalTaskSuccessAction,
    startContributorJournalTaskAction,
    startContributorJournalTaskSuccessAction,
    updateContributorJournalAction,
    updateContributorJournalDocumentAction,
    updateContributorJournalDocumentErrorAction,
    updateContributorJournalDocumentSuccessAction,
    updateContributorJournalEntryAction,
    updateContributorJournalEntryErrorAction,
    updateContributorJournalEntrySuccessAction,
    updateContributorJournalPhotoAction,
    updateContributorJournalPhotoErrorAction,
    updateContributorJournalPhotoSuccessAction,
    updateContributorJournalPlanAction, updateContributorJournalPlanErrorAction,
    updateContributorJournalPlanSuccessAction,
    updateContributorJournalSuccessAction,
    updateContributorJournalThreadAction,
    updateContributorJournalThreadErrorAction,
    updateContributorJournalThreadSuccessAction
} from '@app/registry/contributor-journals/store/contributor-journal.action';
import {TypedAction} from '@ngrx/store/src/models';

@Injectable()
export class ContributorJournalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                    private registryService: RegistryService) {
    }

    findContributorJournalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalByReferenceNoAction),
            switchMap(action => this.registryService.findContributorJournalByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findContributorJournalByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findContributorJournalByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedContributorJournalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedContributorJournalsAction),
            switchMap(action => this.registryService.findAssignedContributorJournals(action.filter, action.page)
                .pipe(
                    map(result => findAssignedContributorJournalsSuccessAction(result)),
                    catchError(err => of(
                        findContributorJournalByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledContributorJournalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledContributorJournalsAction),
            switchMap(action => this.registryService.findPooledContributorJournals(action.filter, action.page)
                .pipe(
                    map(result => findPooledContributorJournalsSuccessAction(result)),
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

    findContributorJournalTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalTaskByTaskIdAction),
            switchMap(action => this.registryService.findContributorJournalTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findContributorJournalTaskByTaskIdSuccessAction(task)),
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

    findContributorJournalRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalRecordByRecordIdAction),
            switchMap(action =>
                this.registryService.findContributorJournalRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findContributorJournalRecordByRecordIdSuccessAction(record)),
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

    findRecordContributorJournals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordContributorJournalsAction),
            switchMap(action =>
                this.registryService.findRecordContributorJournals(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordContributorJournalsSuccessAction(result)),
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

    findPagedContributorJournals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributorJournalsAction),
            switchMap(action =>
                this.registryService.findPagedContributorJournals(action.filter, action.page)
                    .pipe(
                        map(result => findPagedContributorJournalsSuccessAction(result)),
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


    startContributorJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startContributorJournalTaskAction),
            switchMap(action => this.registryService.startContributorJournalTask(action)
                .pipe(
                    map(taskId => {
                        this.router.navigate(['maintenance/contributor-journals/assigned', taskId]);
                        return startContributorJournalTaskSuccessAction({message: ''});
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


    completeContributorJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeContributorJournalTaskAction),
            switchMap(action => this.registryService.completeContributorJournalTask(action.taskId)
                .pipe(
                    map(_ => {
                        this.router.navigate(['maintenance/contributor-journals/assigned']);
                        return completeContributorJournalTaskSuccessAction({message: 'success'});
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


    claimContributorJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimContributorJournalTaskAction),
            switchMap(action =>
                this.registryService.claimContributorJournalTask(action.taskIds)
                    .pipe(
                        map(_ => {
                            this.router.navigate(['maintenance/contributor-journal-tasks/assigned']);
                            return claimContributorJournalTaskSuccessAction({message: ''});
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

    releaseContributorJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseContributorJournalTaskAction),
            switchMap(action =>
                this.registryService.releaseContributorJournalTask(action.taskId)
                    .pipe(
                        map(_ => {
                            this.router.navigate(['maintenance/contributor-journal-tasks/assigned']);
                            return releaseContributorJournalTaskSuccessAction({message: ''});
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


    removeContributorJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeContributorJournalTaskAction),
            switchMap(action => this.registryService.removeContributorJournalTask(action.taskId, action.body)
                .pipe(
                    map(message => {
                        this.router.navigate(['maintenance/contributor-journal-tasks/assigned']);
                        return removeContributorJournalTaskSuccessAction({message: 'success'});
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


    updateContributorJournal$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorJournalAction),
            switchMap(action => this.registryService.updateContributorJournal(action)
                .pipe(
                    concatMap((wokOrderRequest: ContributorJournal) => [
                        updateContributorJournalSuccessAction(wokOrderRequest)]),
                    withLatestFrom(this.store.pipe(select(selectContributorJournal))),
                    map((latest) => latest[1]),
                    map((request) => findContributorJournalByReferenceNoAction({referenceNo: request.referenceNo})),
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


    countAssignedContributorJournalTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedContributorJournalAction),
        switchMap(action =>
            this.registryService.countAssignedContributorJournalTask()
                .pipe(
                    map(result => countAssignedContributorJournalSuccessAction({count: result})),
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

    countPooledContributorJournalTask = createEffect(() => this.action$.pipe(
        ofType(countPooledContributorJournalAction),
        switchMap(action =>
            this.registryService.countPooledContributorJournalTask()
                .pipe(
                    map(result => countPooledContributorJournalSuccessAction({count: result})),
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


    // thread, material, attachments

    findContributorJournalThreads$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalThreadsAction),
            switchMap(ContributorJournal => this.registryService.findContributorJournalThreads(ContributorJournal)
                .pipe(
                    map((result) => findContributorJournalThreadsSuccessAction({threads: result})),
                    catchError(error => of(findContributorJournalThreadsErrorAction(error))))),
        ));


    addContributorJournalThread$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributorJournalThreadAction),
            switchMap(action => this.registryService.addContributorJournalThread(action.contributorJournal, action.thread)
                .pipe(
                    map(success => addContributorJournalThreadSuccessAction(success)),
                    catchError(error => of(addContributorJournalThreadErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, journal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: journal.referenceNo})
            ])
        ));

    updateContributorJournalThread$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorJournalThreadAction),
            switchMap(action => this.registryService.updateContributorJournalThread(action.contributorJournal, action.thread)
                .pipe(
                    map(success => updateContributorJournalThreadSuccessAction(success)),
                    catchError(error => of(updateContributorJournalThreadErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, journal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: journal.referenceNo})
            ])
        ));

    deleteContributorJournalThread$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributorJournalThreadAction),
            switchMap(action => this.registryService.deleteContributorJournalThread(action.contributorJournal, action.thread)
                .pipe(
                    map(success => deleteContributorJournalThreadSuccessAction(success)),
                    catchError(error => of(deleteContributorJournalThreadErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, journal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: journal.referenceNo})
            ])
        ));

    findContributorJournalEntries$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalEntriesAction),
            switchMap(ContributorJournal => this.registryService.findContributorJournalEntries(ContributorJournal)
                .pipe(
                    map((result) => findContributorJournalEntriesSuccessAction({materials: result})),
                    catchError(error => of(findContributorJournalEntriesErrorAction(error))))),
        ));


    addContributorJournalEntry$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributorJournalEntryAction),
            switchMap(action => this.registryService.addContributorJournalEntry(action.contributorJournal, action.material)
                .pipe(
                    map(success => addContributorJournalEntrySuccessAction(success)),
                    catchError(error => of(addContributorJournalEntryErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, journal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: journal.referenceNo})
            ])
        ));

    updateContributorJournalEntry$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorJournalEntryAction),
            switchMap(action => this.registryService.updateContributorJournalEntry(action.contributorJournal, action.material)
                .pipe(
                    map(success => updateContributorJournalEntrySuccessAction(success)),
                    catchError(error => of(updateContributorJournalEntryErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, journal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: journal.referenceNo})
            ])
        ));

    deleteContributorJournalEntry$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributorJournalEntryAction),
            switchMap(action => this.registryService.deleteContributorJournalEntry(action.contributorJournal, action.material)
                .pipe(
                    map(success => deleteContributorJournalEntrySuccessAction(success)),
                    catchError(error => of(deleteContributorJournalEntryErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, journal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: journal.referenceNo})
            ])
        ));
}
