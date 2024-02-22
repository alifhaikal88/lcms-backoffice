import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {AccountingService} from '@app/services/accounting.service';
import {ContributorJournal} from '@app/shared/models/contributor-journal.model';
import {selectContributorJournal} from '@app/accounting/contributor-journals/store/contributor-journal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/state/toast.action';
import {
    addContributorJournalEntryAction,
    addContributorJournalEntryErrorAction,
    addContributorJournalEntrySuccessAction,
    addContributorJournalTransactionAction,
    addContributorJournalTransactionErrorAction,
    addContributorJournalTransactionSuccessAction,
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
    deleteContributorJournalTransactionAction,
    deleteContributorJournalTransactionErrorAction,
    deleteContributorJournalTransactionSuccessAction,
    findAssignedContributorJournalsAction,
    findAssignedContributorJournalsSuccessAction,
    findContributorJournalByReferenceNoAction,
    findContributorJournalByReferenceNoErrorAction,
    findContributorJournalByReferenceNoSuccessAction,
    findContributorJournalEntriesAction,
    findContributorJournalEntriesErrorAction,
    findContributorJournalEntriesSuccessAction,
    findContributorJournalRecordByRecordIdAction,
    findContributorJournalRecordByRecordIdSuccessAction,
    findContributorJournalTaskByTaskIdAction,
    findContributorJournalTaskByTaskIdSuccessAction,
    findContributorJournalTransactionsAction,
    findContributorJournalTransactionsErrorAction,
    findContributorJournalTransactionsSuccessAction,
    findPagedContributorJournalsAction,
    findPagedContributorJournalsSuccessAction,
    findPooledContributorJournalsAction,
    findPooledContributorJournalsSuccessAction,
    findRecordContributorJournalsAction,
    findRecordContributorJournalsSuccessAction,
    releaseContributorJournalTaskAction,
    releaseContributorJournalTaskSuccessAction,
    removeContributorJournalTaskAction,
    removeContributorJournalTaskSuccessAction,
    startContributorJournalTaskAction,
    startContributorJournalTaskSuccessAction,
    updateContributorJournalAction,
    updateContributorJournalEntryAction,
    updateContributorJournalEntryErrorAction,
    updateContributorJournalEntrySuccessAction,
    updateContributorJournalSuccessAction,
    updateContributorJournalTransactionAction,
    updateContributorJournalTransactionErrorAction,
    updateContributorJournalTransactionSuccessAction,
} from '@app/accounting/contributor-journals/store/contributor-journal.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

@Injectable()
export class ContributorJournalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private accountingService: AccountingService) {
    }

    findContributorJournalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalByReferenceNoAction),
            switchMap(action => this.accountingService.findContributorJournalByReferenceNo(action.referenceNo)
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
            switchMap(action => this.accountingService.findAssignedContributorJournals(action.filter, action.page)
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
            switchMap(action => this.accountingService.findPooledContributorJournals(action.filter, action.page)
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
            switchMap(action => this.accountingService.findContributorJournalTaskByTaskId(action.taskId)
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
                this.accountingService.findContributorJournalRecordByRecordId(action.recordId)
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
                this.accountingService.findRecordContributorJournals(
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
                this.accountingService.findPagedContributorJournals(action.filter, action.page)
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
            switchMap(starter => this.accountingService.startContributorJournalTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['accounting/contributor-journals/workflow/task', success.result]);
                        // this.router.navigate(['accounting/contributor-journals/inbox/assigned', success.result]);
                        return startContributorJournalTaskSuccessAction(success);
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
            switchMap(action => this.accountingService.completeContributorJournalTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['accounting/contributor-journals/inbox/assigned']);
                        return completeContributorJournalTaskSuccessAction(success);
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
                this.accountingService.claimContributorJournalTask(action.taskIds)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['accounting/contributor-journal-tasks/assigned']);
                            return claimContributorJournalTaskSuccessAction(success);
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
                this.accountingService.releaseContributorJournalTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['accounting/contributor-journal-tasks/assigned']);
                            return releaseContributorJournalTaskSuccessAction(success);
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
            switchMap(action => this.accountingService.removeContributorJournalTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['accounting/contributor-journal-tasks/assigned']);
                        return removeContributorJournalTaskSuccessAction(success);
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
            switchMap(action => this.accountingService.updateContributorJournal(action)
                .pipe(
                    concatMap((journal: ContributorJournal) => [
                        updateContributorJournalSuccessAction(journal)]),
                    withLatestFrom(this.store.pipe(select(selectContributorJournal))),
                    concatMap(([action, journal]: [TypedAction<any>, ContributorJournal]) => [
                        findContributorJournalByReferenceNoAction({referenceNo: journal.referenceNo})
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


    countAssignedContributorJournalTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedContributorJournalAction),
        switchMap(action =>
            this.accountingService.countAssignedContributorJournalTask()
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
        switchMap(() =>
            this.accountingService.countPooledContributorJournalTask()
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


    // entries

    findContributorJournalEntries$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalEntriesAction),
            switchMap(journal => this.accountingService.findContributorJournalEntries(journal)
                .pipe(
                    map((result) => findContributorJournalEntriesSuccessAction({entries: result})),
                    catchError(error => of(findContributorJournalEntriesErrorAction(error))))),
        ));


    addContributorJournalEntry$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributorJournalEntryAction),
            switchMap(action => this.accountingService.addContributorJournalEntry(action.journal, action.entry)
                .pipe(
                    map(success => addContributorJournalEntrySuccessAction(success)),
                    catchError(error => of(addContributorJournalEntryErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([, journal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: journal.referenceNo})
            ])
        ));

    updateContributorJournalEntry$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorJournalEntryAction),
            switchMap(action => this.accountingService.updateContributorJournalEntry(action.journal, action.entry)
                .pipe(
                    map(success => updateContributorJournalEntrySuccessAction(success)),
                    catchError(error => of(updateContributorJournalEntryErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([, journal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: journal.referenceNo})
            ])
        ));

    deleteContributorJournalEntry$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributorJournalEntryAction),
            switchMap(action => this.accountingService.deleteContributorJournalEntry(action.journal, action.entry)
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
    // transactions

    findContributorJournalTransactions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalTransactionsAction),
            switchMap(journal => this.accountingService.findContributorJournalTransactions(journal)
                .pipe(
                    map((result) => findContributorJournalTransactionsSuccessAction({transactions: result})),
                    catchError(error => of(findContributorJournalTransactionsErrorAction(error))))),
        ));


    addContributorJournalTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributorJournalTransactionAction),
            switchMap(action => this.accountingService.addContributorJournalTransaction(action.journal, action.transaction)
                .pipe(
                    map(success => addContributorJournalTransactionSuccessAction(success)),
                    catchError(error => of(addContributorJournalTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, journal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: journal.referenceNo})
            ])
        ));

    updateContributorJournalTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorJournalTransactionAction),
            switchMap(action => this.accountingService.updateContributorJournalTransaction(action.journal, action.transaction)
                .pipe(
                    map(success => updateContributorJournalTransactionSuccessAction(success)),
                    catchError(error => of(updateContributorJournalTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, journal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: journal.referenceNo})
            ])
        ));

    deleteContributorJournalTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributorJournalTransactionAction),
            switchMap(action => this.accountingService.deleteContributorJournalTransaction(action.journal, action.transaction)
                .pipe(
                    map(success => deleteContributorJournalTransactionSuccessAction(success)),
                    catchError(error => of(deleteContributorJournalTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournal))),
            concatMap(([action, journal]: [TypedAction<any>, ContributorJournal]) => [
                findContributorJournalByReferenceNoAction({referenceNo: journal.referenceNo})
            ])
        ));
}
