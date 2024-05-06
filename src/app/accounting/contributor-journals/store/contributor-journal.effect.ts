import {catchError, concatMap, delay, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {AccountingService} from '@app/services/accounting.service';
import {ContributorJournal, ContributorJournalTaskSummary} from '@app/shared/models/contributor-journal.model';
import {
    selectContributorJournal,
    selectContributorJournalTask
} from '@app//accounting/contributor-journals/store/contributor-journal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    addContributorJournalEntryAction,
    addContributorJournalEntryErrorAction,
    addContributorJournalEntrySuccessAction,
    addContributorJournalTransactionAction,
    addContributorJournalTransactionErrorAction,
    addContributorJournalTransactionSuccessAction,
    claimContributorJournalTaskAction,
    claimContributorJournalTaskErrorAction,
    claimContributorJournalTaskSuccessAction,
    completeContributorJournalTaskAction,
    completeContributorJournalTaskErrorAction,
    completeContributorJournalTaskSuccessAction,
    countContributorJournalTaskAction,
    countContributorJournalTaskSuccessAction,
    deleteContributorJournalEntryAction,
    deleteContributorJournalEntryErrorAction,
    deleteContributorJournalEntrySuccessAction,
    deleteContributorJournalTransactionAction,
    deleteContributorJournalTransactionErrorAction,
    deleteContributorJournalTransactionSuccessAction,
    findArchivedContributorJournalsAction,
    findArchivedContributorJournalsErrorAction,
    findArchivedContributorJournalsSuccessAction,
    findAssignedContributorJournalsAction,
    findAssignedContributorJournalsSuccessAction,
    findContributorJournalByReferenceNoAction,
    findContributorJournalByReferenceNoErrorAction,
    findContributorJournalByReferenceNoSuccessAction,
    findContributorJournalEntriesAction,
    findContributorJournalEntriesErrorAction,
    findContributorJournalEntriesSuccessAction,
    findContributorJournalRecordByRecordIdAction,
    findContributorJournalRecordByRecordIdErrorAction,
    findContributorJournalRecordByRecordIdSuccessAction,
    findContributorJournalTaskByTaskIdAction,
    findContributorJournalTaskByTaskIdErrorAction,
    findContributorJournalTaskByTaskIdSuccessAction,
    findContributorJournalTransactionsAction,
    findContributorJournalTransactionsErrorAction,
    findContributorJournalTransactionsSuccessAction,
    findPagedContributorJournalsAction,
    findPagedContributorJournalsErrorAction,
    findPagedContributorJournalsSuccessAction,
    findPooledContributorJournalsAction,
    findPooledContributorJournalsErrorAction,
    findPooledContributorJournalsSuccessAction,
    navigateToAssignedInboxAction,
    navigateToPooledInboxAction,
    releaseContributorJournalTaskAction,
    releaseContributorJournalTaskSuccessAction,
    removeContributorJournalTaskAction,
    removeContributorJournalTaskSuccessAction,
    startContributorJournalTaskAction,
    startContributorJournalTaskErrorAction,
    startContributorJournalTaskSuccessAction,
    updateContributorJournalAction,
    updateContributorJournalEntryAction,
    updateContributorJournalEntryErrorAction,
    updateContributorJournalEntrySuccessAction,
    updateContributorJournalSuccessAction,
    updateContributorJournalTransactionAction,
    updateContributorJournalTransactionErrorAction,
    updateContributorJournalTransactionSuccessAction,
} from '@app//accounting/contributor-journals/store/contributor-journal.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {ToastService} from "@app/services/toast.service";

@Injectable()
export class ContributorJournalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private toastService: ToastService,
                private accountingService: AccountingService) {
    }

    findContributorJournalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalByReferenceNoAction),
            switchMap(action => this.accountingService.findContributorJournalByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findContributorJournalByReferenceNoSuccessAction(result)),
                    catchError(err => of(findContributorJournalByReferenceNoErrorAction(err)))))
        )
    );

    findAssignedContributorJournalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedContributorJournalsAction),
            switchMap(action => this.accountingService.findAssignedContributorJournals(action.filter, action.page)
                .pipe(
                    map(result => findAssignedContributorJournalsSuccessAction(result)),
                    catchError(err => of(findContributorJournalByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledContributorJournalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledContributorJournalsAction),
            switchMap(action => this.accountingService.findPooledContributorJournals(action.filter, action.page)
                .pipe(
                    map(result => findPooledContributorJournalsSuccessAction(result)),
                    catchError(err => of(findPooledContributorJournalsErrorAction(err)))
                )
            ))
    );

    findArchivedContributorJournals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findArchivedContributorJournalsAction),
            switchMap(action =>
                this.accountingService.findArchivedRecordContributorJournals(
                    action.filter,
                    action.fromDate,
                    action.toDate,
                    action.flowState,
                    action.page,
                ).pipe(
                    map(result => findArchivedContributorJournalsSuccessAction(result)),
                    catchError(err => of(findArchivedContributorJournalsErrorAction(err)))
                )
            )
        ));

    findContributorJournalTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorJournalTaskByTaskIdAction),
            switchMap(action => this.accountingService.findContributorJournalTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findContributorJournalTaskByTaskIdSuccessAction(task)),
                    catchError(err => of(findContributorJournalTaskByTaskIdErrorAction(err)))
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
                        catchError(err => of(findContributorJournalRecordByRecordIdErrorAction(err)))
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
                        catchError(err => of(findPagedContributorJournalsErrorAction(err)))
                    )
            )
        ));


    startContributorJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startContributorJournalTaskAction),
            switchMap(starter => this.accountingService.startContributorJournalTask(starter)
                .pipe(
                    concatMap((success: ApplicationSuccess) => [
                        startContributorJournalTaskSuccessAction(success),
                        navigateToAssignedInboxAction()
                    ]),
                    catchError(err => of(startContributorJournalTaskErrorAction(err)))
                ))
        )
    );


    completeContributorJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeContributorJournalTaskAction),
            switchMap(action => this.accountingService.completeContributorJournalTask(action.taskId)
                .pipe(
                    concatMap((success: ApplicationSuccess) => [
                        completeContributorJournalTaskSuccessAction(success),
                        navigateToAssignedInboxAction()
                    ]),
                    catchError(err => of(completeContributorJournalTaskErrorAction))
                )
            )
        ));


    claimContributorJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimContributorJournalTaskAction),
            switchMap(action =>
                this.accountingService.claimContributorJournalTask(action.taskId)
                    .pipe(
                        concatMap((success: ApplicationSuccess) => [
                            claimContributorJournalTaskSuccessAction(success),
                            navigateToAssignedInboxAction()
                        ]),
                        catchError(err => of(claimContributorJournalTaskErrorAction(err)))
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
                            this.router.navigate(['/accounting/contributor-journals/inbox/assigned']);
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
                    concatMap(success => [
                        removeContributorJournalTaskSuccessAction(success),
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


    countContributorJournalTask = createEffect(() => this.action$.pipe(
        ofType(countContributorJournalTaskAction),
        switchMap(action =>
            this.accountingService.countContributorJournalTask()
                .pipe(
                    map(result => countContributorJournalTaskSuccessAction(result)),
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
                    catchError(error => of(addContributorJournalEntryErrorAction(error))),
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorJournalTask))),
            concatMap(([, task]: [TypedAction<any>, ContributorJournalTaskSummary]) => [
                findContributorJournalTaskByTaskIdAction({taskId: task.taskId})
            ])
        ));

    updateContributorJournalEntry$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorJournalEntryAction),
            switchMap(action => this.accountingService.updateContributorJournalEntry(action.journal, action.entry)
                .pipe(
                    map(success => updateContributorJournalEntrySuccessAction(success)),
                    catchError(error => of(updateContributorJournalEntryErrorAction(error))),
                    withLatestFrom(this.store.pipe(select(selectContributorJournal))),
                    concatMap(([, journal]: [TypedAction<any>, ContributorJournal]) => [
                        findContributorJournalByReferenceNoAction({referenceNo: journal.referenceNo})
                    ])
                )
            ),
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


    // navigate
    navigateToAssignedInbox$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToAssignedInboxAction),
                tap(() => this.router.navigate(['/accounting/contributor-journals/inbox/assigned']))
            ),
        {dispatch: false}
    );
    navigateToPooledInbox$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToPooledInboxAction),
                tap(() => this.router.navigate(['/accounting/contributor-journals/inbox/pooled']))
            ),
        {dispatch: false}
    );

    //  toast
    showSuccessToast$ = createEffect(() =>
            this.action$.pipe(
                ofType(
                    startContributorJournalTaskSuccessAction,
                    addContributorJournalEntrySuccessAction,
                    completeContributorJournalTaskSuccessAction,
                    claimContributorJournalTaskSuccessAction,
                    releaseContributorJournalTaskSuccessAction),
                delay(500),
                tap((action) => {
                    console.log('showSuccess');
                    this.toastService.showSuccess('Success', action.message);
                })
            ),
        {dispatch: false}
    );

    showErrorToast$ = createEffect(() =>
            this.action$.pipe(
                ofType(
                    startContributorJournalTaskErrorAction,
                    addContributorJournalEntryErrorAction),
                delay(500),
                tap((action) => {
                    console.log('showError');
                    this.toastService.showError('Error', action.message);
                })
            ),
        {dispatch: false}
    );
}
