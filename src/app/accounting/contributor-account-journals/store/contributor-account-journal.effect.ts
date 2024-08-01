import {catchError, concatMap, delay, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {AccountingService} from '@app/services/accounting.service';
import {
    ContributorAccountJournal,
    ContributorAccountJournalTaskSummary
} from '@app/shared/models/contributor-account-journal.model';
import {
    selectContributorAccountJournal,
    selectContributorAccountJournalTask
} from '@app//accounting/contributor-account-journals/store/contributor-account-journal.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    addContributorAccountJournalEntryAction,
    addContributorAccountJournalEntryErrorAction,
    addContributorAccountJournalEntrySuccessAction,
    addContributorAccountJournalTransactionAction,
    addContributorAccountJournalTransactionErrorAction,
    addContributorAccountJournalTransactionSuccessAction,
    claimContributorAccountJournalTaskAction,
    claimContributorAccountJournalTaskErrorAction,
    claimContributorAccountJournalTaskSuccessAction,
    completeContributorAccountJournalTaskAction,
    completeContributorAccountJournalTaskErrorAction,
    completeContributorAccountJournalTaskSuccessAction,
    countContributorAccountJournalTaskAction,
    countContributorAccountJournalTaskSuccessAction,
    deleteContributorAccountJournalEntryAction,
    deleteContributorAccountJournalEntryErrorAction,
    deleteContributorAccountJournalEntrySuccessAction,
    deleteContributorAccountJournalTransactionAction,
    deleteContributorAccountJournalTransactionErrorAction,
    deleteContributorAccountJournalTransactionSuccessAction,
    findArchivedContributorAccountJournalsAction,
    findArchivedContributorAccountJournalsErrorAction,
    findArchivedContributorAccountJournalsSuccessAction,
    findAssignedContributorAccountJournalsAction,
    findAssignedContributorAccountJournalsSuccessAction,
    findContributorAccountJournalByReferenceNoAction,
    findContributorAccountJournalByReferenceNoErrorAction,
    findContributorAccountJournalByReferenceNoSuccessAction,
    findContributorAccountJournalEntriesAction,
    findContributorAccountJournalEntriesErrorAction,
    findContributorAccountJournalEntriesSuccessAction,
    findContributorAccountJournalRecordByRecordIdAction,
    findContributorAccountJournalRecordByRecordIdErrorAction,
    findContributorAccountJournalRecordByRecordIdSuccessAction,
    findContributorAccountJournalTaskByTaskIdAction,
    findContributorAccountJournalTaskByTaskIdErrorAction,
    findContributorAccountJournalTaskByTaskIdSuccessAction,
    findContributorAccountJournalTransactionsAction,
    findContributorAccountJournalTransactionsErrorAction,
    findContributorAccountJournalTransactionsSuccessAction,
    findPagedContributorAccountJournalsAction,
    findPagedContributorAccountJournalsErrorAction,
    findPagedContributorAccountJournalsSuccessAction,
    findPooledContributorAccountJournalsAction,
    findPooledContributorAccountJournalsErrorAction,
    findPooledContributorAccountJournalsSuccessAction,
    navigateToAssignedInboxAction,
    navigateToPooledInboxAction,
    releaseContributorAccountJournalTaskAction,
    releaseContributorAccountJournalTaskSuccessAction,
    removeContributorAccountJournalTaskAction,
    removeContributorAccountJournalTaskSuccessAction,
    startContributorAccountJournalTaskAction,
    startContributorAccountJournalTaskErrorAction,
    startContributorAccountJournalTaskSuccessAction,
    updateContributorAccountJournalAction,
    updateContributorAccountJournalEntryAction,
    updateContributorAccountJournalEntryErrorAction,
    updateContributorAccountJournalEntrySuccessAction,
    updateContributorAccountJournalSuccessAction,
    updateContributorAccountJournalTransactionAction,
    updateContributorAccountJournalTransactionErrorAction,
    updateContributorAccountJournalTransactionSuccessAction,
} from '@app//accounting/contributor-account-journals/store/contributor-account-journal.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {ToastService} from "@app/services/toast.service";

@Injectable()
export class ContributorAccountJournalEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private toastService: ToastService,
                private accountingService: AccountingService) {
    }

    findContributorAccountJournalByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountJournalByReferenceNoAction),
            switchMap(action => this.accountingService.findContributorAccountJournalByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findContributorAccountJournalByReferenceNoSuccessAction(result)),
                    catchError(err => of(findContributorAccountJournalByReferenceNoErrorAction(err)))))
        )
    );

    findAssignedContributorAccountJournalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedContributorAccountJournalsAction),
            switchMap(action => this.accountingService.findAssignedContributorAccountJournals(action.filter, action.limit, action.page)
                .pipe(
                    map(result => findAssignedContributorAccountJournalsSuccessAction(result)),
                    catchError(err => of(findContributorAccountJournalByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledContributorAccountJournalTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledContributorAccountJournalsAction),
            switchMap(action => this.accountingService.findPooledContributorAccountJournals(action.filter, action.limit, action.page)
                .pipe(
                    map(result => findPooledContributorAccountJournalsSuccessAction(result)),
                    catchError(err => of(findPooledContributorAccountJournalsErrorAction(err)))
                )
            ))
    );

    findArchivedContributorAccountJournals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findArchivedContributorAccountJournalsAction),
            switchMap(action =>
                this.accountingService.findArchivedRecordContributorAccountJournals(
                    action.filter,
                    action.fromDate,
                    action.toDate,
                    action.flowState,
                    action.limit,
                    action.page,
                ).pipe(
                    map(result => findArchivedContributorAccountJournalsSuccessAction(result)),
                    catchError(err => of(findArchivedContributorAccountJournalsErrorAction(err)))
                )
            )
        ));

    findContributorAccountJournalTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountJournalTaskByTaskIdAction),
            switchMap(action => this.accountingService.findContributorAccountJournalTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findContributorAccountJournalTaskByTaskIdSuccessAction(task)),
                    catchError(err => of(findContributorAccountJournalTaskByTaskIdErrorAction(err)))
                )
            )
        ));

    findContributorAccountJournalRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountJournalRecordByRecordIdAction),
            switchMap(action =>
                this.accountingService.findContributorAccountJournalRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findContributorAccountJournalRecordByRecordIdSuccessAction(record)),
                        catchError(err => of(findContributorAccountJournalRecordByRecordIdErrorAction(err)))
                    )
            )
        ));


    findPagedContributorAccountJournals$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributorAccountJournalsAction),
            switchMap(action =>
                this.accountingService.findPagedContributorAccountJournals(action.filter, action.limit, action.page)
                    .pipe(
                        map(result => findPagedContributorAccountJournalsSuccessAction(result)),
                        catchError(err => of(findPagedContributorAccountJournalsErrorAction(err)))
                    )
            )
        ));


    startContributorAccountJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startContributorAccountJournalTaskAction),
            switchMap(starter => this.accountingService.startContributorAccountJournalTask(starter)
                .pipe(
                    concatMap((success: ApplicationSuccess) => [
                        startContributorAccountJournalTaskSuccessAction(success),
                        navigateToAssignedInboxAction()
                    ]),
                    catchError(err => of(startContributorAccountJournalTaskErrorAction(err)))
                ))
        )
    );


    completeContributorAccountJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeContributorAccountJournalTaskAction),
            switchMap(action => this.accountingService.completeContributorAccountJournalTask(action.taskId)
                .pipe(
                    concatMap((success: ApplicationSuccess) => [
                        completeContributorAccountJournalTaskSuccessAction(success),
                        navigateToAssignedInboxAction()
                    ]),
                    catchError(err => of(completeContributorAccountJournalTaskErrorAction))
                )
            )
        ));


    claimContributorAccountJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimContributorAccountJournalTaskAction),
            switchMap(action =>
                this.accountingService.claimContributorAccountJournalTask(action.taskId)
                    .pipe(
                        concatMap((success: ApplicationSuccess) => [
                            claimContributorAccountJournalTaskSuccessAction(success),
                            navigateToAssignedInboxAction()
                        ]),
                        catchError(err => of(claimContributorAccountJournalTaskErrorAction(err)))
                    )
            )
        ));

    releaseContributorAccountJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseContributorAccountJournalTaskAction),
            switchMap(action =>
                this.accountingService.releaseContributorAccountJournalTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['/accounting/contributor-account-journals/inbox/assigned']);
                            return releaseContributorAccountJournalTaskSuccessAction(success);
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


    removeContributorAccountJournalTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeContributorAccountJournalTaskAction),
            switchMap(action => this.accountingService.removeContributorAccountJournalTask(action.taskId, action.body)
                .pipe(
                    concatMap(success => [
                        removeContributorAccountJournalTaskSuccessAction(success),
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


    updateContributorAccountJournal$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorAccountJournalAction),
            switchMap(action => this.accountingService.updateContributorAccountJournal(action)
                .pipe(
                    concatMap((journal: ContributorAccountJournal) => [
                        updateContributorAccountJournalSuccessAction(journal)]),
                    withLatestFrom(this.store.pipe(select(selectContributorAccountJournal))),
                    concatMap(([action, journal]: [TypedAction<any>, ContributorAccountJournal]) => [
                        findContributorAccountJournalByReferenceNoAction({referenceNo: journal.referenceNo})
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


    countContributorAccountJournalTask = createEffect(() => this.action$.pipe(
        ofType(countContributorAccountJournalTaskAction),
        switchMap(action =>
            this.accountingService.countContributorAccountJournalTask()
                .pipe(
                    map(result => countContributorAccountJournalTaskSuccessAction(result)),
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

    findContributorAccountJournalEntries$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountJournalEntriesAction),
            switchMap(journal => this.accountingService.findContributorAccountJournalEntries(journal)
                .pipe(
                    map((result) => findContributorAccountJournalEntriesSuccessAction({entries: result})),
                    catchError(error => of(findContributorAccountJournalEntriesErrorAction(error))))),
        ));


    addContributorAccountJournalEntry$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributorAccountJournalEntryAction),
            switchMap(action => this.accountingService.addContributorAccountJournalEntry(action.journal, action.entry)
                .pipe(
                    map(success => addContributorAccountJournalEntrySuccessAction(success)),
                    catchError(error => of(addContributorAccountJournalEntryErrorAction(error))),
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorAccountJournalTask))),
            concatMap(([, task]: [TypedAction<any>, ContributorAccountJournalTaskSummary]) => [
                findContributorAccountJournalTaskByTaskIdAction({taskId: task.taskId})
            ])
        ));

    updateContributorAccountJournalEntry$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorAccountJournalEntryAction),
            switchMap(action => this.accountingService.updateContributorAccountJournalEntry(action.journal, action.entry)
                .pipe(
                    map(success => updateContributorAccountJournalEntrySuccessAction(success)),
                    catchError(error => of(updateContributorAccountJournalEntryErrorAction(error))),
                    withLatestFrom(this.store.pipe(select(selectContributorAccountJournal))),
                    concatMap(([, journal]: [TypedAction<any>, ContributorAccountJournal]) => [
                        findContributorAccountJournalByReferenceNoAction({referenceNo: journal.referenceNo})
                    ])
                )
            ),
        ));

    deleteContributorAccountJournalEntry$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributorAccountJournalEntryAction),
            switchMap(action => this.accountingService.deleteContributorAccountJournalEntry(action.journal, action.entry)
                .pipe(
                    map(success => deleteContributorAccountJournalEntrySuccessAction(success)),
                    catchError(error => of(deleteContributorAccountJournalEntryErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorAccountJournal))),
            concatMap(([action, journal]: [TypedAction<any>, ContributorAccountJournal]) => [
                findContributorAccountJournalByReferenceNoAction({referenceNo: journal.referenceNo})
            ])
        ));

    // transactions
    findContributorAccountJournalTransactions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountJournalTransactionsAction),
            switchMap(journal => this.accountingService.findContributorAccountJournalTransactions(journal)
                .pipe(
                    map((result) => findContributorAccountJournalTransactionsSuccessAction({transactions: result})),
                    catchError(error => of(findContributorAccountJournalTransactionsErrorAction(error))))),
        ));


    addContributorAccountJournalTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributorAccountJournalTransactionAction),
            switchMap(action => this.accountingService.addContributorAccountJournalTransaction(action.journal, action.transaction)
                .pipe(
                    map(success => addContributorAccountJournalTransactionSuccessAction(success)),
                    catchError(error => of(addContributorAccountJournalTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorAccountJournal))),
            concatMap(([action, journal]: [TypedAction<any>, ContributorAccountJournal]) => [
                findContributorAccountJournalByReferenceNoAction({referenceNo: journal.referenceNo})
            ])
        ));

    updateContributorAccountJournalTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorAccountJournalTransactionAction),
            switchMap(action => this.accountingService.updateContributorAccountJournalTransaction(action.journal, action.transaction)
                .pipe(
                    map(success => updateContributorAccountJournalTransactionSuccessAction(success)),
                    catchError(error => of(updateContributorAccountJournalTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorAccountJournal))),
            concatMap(([action, journal]: [TypedAction<any>, ContributorAccountJournal]) => [
                findContributorAccountJournalByReferenceNoAction({referenceNo: journal.referenceNo})
            ])
        ));

    deleteContributorAccountJournalTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributorAccountJournalTransactionAction),
            switchMap(action => this.accountingService.deleteContributorAccountJournalTransaction(action.journal, action.transaction)
                .pipe(
                    map(success => deleteContributorAccountJournalTransactionSuccessAction(success)),
                    catchError(error => of(deleteContributorAccountJournalTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorAccountJournal))),
            concatMap(([action, journal]: [TypedAction<any>, ContributorAccountJournal]) => [
                findContributorAccountJournalByReferenceNoAction({referenceNo: journal.referenceNo})
            ])
        ));


    // navigate
    navigateToAssignedInbox$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToAssignedInboxAction),
                tap(() => this.router.navigate(['/accounting/contributor-account-journals/inbox/assigned']))
            ),
        {dispatch: false}
    );
    navigateToPooledInbox$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToPooledInboxAction),
                tap(() => this.router.navigate(['/accounting/contributor-account-journals/inbox/pooled']))
            ),
        {dispatch: false}
    );

    //  toast
    showSuccessToast$ = createEffect(() =>
            this.action$.pipe(
                ofType(
                    startContributorAccountJournalTaskSuccessAction,
                    addContributorAccountJournalEntrySuccessAction,
                    completeContributorAccountJournalTaskSuccessAction,
                    claimContributorAccountJournalTaskSuccessAction,
                    releaseContributorAccountJournalTaskSuccessAction),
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
                    startContributorAccountJournalTaskErrorAction,
                    addContributorAccountJournalEntryErrorAction),
                delay(500),
                tap((action) => {
                    console.log('showError');
                    this.toastService.showError('Error', action.message);
                })
            ),
        {dispatch: false}
    );
}
