import {catchError, concatMap, delay, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {AccountingService} from '@app/services/accounting.service';
import {ContributorAccountRollover, ContributorAccountRolloverTaskSummary} from '@app/shared/models/contributor-account-rollover.model';
import {
    selectContributorAccountRollover,
    selectContributorAccountRolloverTask
} from '@app//accounting/contributor-account-rollovers/store/contributor-account-rollover.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {
    addContributorAccountRolloverTransactionAction,
    addContributorAccountRolloverTransactionErrorAction,
    addContributorAccountRolloverTransactionSuccessAction,
    claimContributorAccountRolloverTaskAction,
    claimContributorAccountRolloverTaskErrorAction,
    claimContributorAccountRolloverTaskSuccessAction,
    completeContributorAccountRolloverTaskAction,
    completeContributorAccountRolloverTaskErrorAction,
    completeContributorAccountRolloverTaskSuccessAction,
    countContributorAccountRolloverTaskAction,
    countContributorAccountRolloverTaskSuccessAction,
    deleteContributorAccountRolloverTransactionAction,
    deleteContributorAccountRolloverTransactionErrorAction,
    deleteContributorAccountRolloverTransactionSuccessAction,
    findArchivedContributorAccountRolloversAction,
    findArchivedContributorAccountRolloversErrorAction,
    findArchivedContributorAccountRolloversSuccessAction,
    findAssignedContributorAccountRolloversAction,
    findAssignedContributorAccountRolloversSuccessAction,
    findContributorAccountRolloverByReferenceNoAction,
    findContributorAccountRolloverByReferenceNoErrorAction,
    findContributorAccountRolloverByReferenceNoSuccessAction,
    findContributorAccountRolloverRecordByRecordIdAction,
    findContributorAccountRolloverRecordByRecordIdErrorAction,
    findContributorAccountRolloverRecordByRecordIdSuccessAction,
    findContributorAccountRolloverTaskByTaskIdAction,
    findContributorAccountRolloverTaskByTaskIdErrorAction,
    findContributorAccountRolloverTaskByTaskIdSuccessAction,
    findContributorAccountRolloverTransactionsAction,
    findContributorAccountRolloverTransactionsErrorAction,
    findContributorAccountRolloverTransactionsSuccessAction,
    findPagedContributorAccountRolloversAction,
    findPagedContributorAccountRolloversErrorAction,
    findPagedContributorAccountRolloversSuccessAction,
    findPooledContributorAccountRolloversAction,
    findPooledContributorAccountRolloversErrorAction,
    findPooledContributorAccountRolloversSuccessAction,
    navigateToAssignedInboxAction,
    navigateToPooledInboxAction,
    releaseContributorAccountRolloverTaskAction,
    releaseContributorAccountRolloverTaskSuccessAction,
    removeContributorAccountRolloverTaskAction,
    removeContributorAccountRolloverTaskSuccessAction,
    startContributorAccountRolloverTaskAction,
    startContributorAccountRolloverTaskErrorAction,
    startContributorAccountRolloverTaskSuccessAction,
    updateContributorAccountRolloverAction,
    updateContributorAccountRolloverSuccessAction,
    updateContributorAccountRolloverTransactionAction,
    updateContributorAccountRolloverTransactionErrorAction,
    updateContributorAccountRolloverTransactionSuccessAction,
} from '@app//accounting/contributor-account-rollovers/store/contributor-account-rollover.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {ToastService} from "@app/services/toast.service";

@Injectable()
export class ContributorAccountRolloverEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private toastService: ToastService,
                private accountingService: AccountingService) {
    }

    findContributorAccountRolloverByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountRolloverByReferenceNoAction),
            switchMap(action => this.accountingService.findContributorAccountRolloverByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findContributorAccountRolloverByReferenceNoSuccessAction(result)),
                    catchError(err => of(findContributorAccountRolloverByReferenceNoErrorAction(err)))))
        )
    );

    findAssignedContributorAccountRolloverTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedContributorAccountRolloversAction),
            switchMap(action => this.accountingService.findAssignedContributorAccountRollovers(action.filter, action.page)
                .pipe(
                    map(result => findAssignedContributorAccountRolloversSuccessAction(result)),
                    catchError(err => of(findContributorAccountRolloverByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledContributorAccountRolloverTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledContributorAccountRolloversAction),
            switchMap(action => this.accountingService.findPooledContributorAccountRollovers(action.filter, action.page)
                .pipe(
                    map(result => findPooledContributorAccountRolloversSuccessAction(result)),
                    catchError(err => of(findPooledContributorAccountRolloversErrorAction(err)))
                )
            ))
    );

    findArchivedContributorAccountRollovers$ = createEffect(() =>
        this.action$.pipe(
            ofType(findArchivedContributorAccountRolloversAction),
            switchMap(action =>
                this.accountingService.findArchivedRecordContributorAccountRollovers(
                    action.filter,
                    action.fromDate,
                    action.toDate,
                    action.flowState,
                    action.page,
                ).pipe(
                    map(result => findArchivedContributorAccountRolloversSuccessAction(result)),
                    catchError(err => of(findArchivedContributorAccountRolloversErrorAction(err)))
                )
            )
        ));

    findContributorAccountRolloverTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountRolloverTaskByTaskIdAction),
            switchMap(action => this.accountingService.findContributorAccountRolloverTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findContributorAccountRolloverTaskByTaskIdSuccessAction(task)),
                    catchError(err => of(findContributorAccountRolloverTaskByTaskIdErrorAction(err)))
                )
            )
        ));

    findContributorAccountRolloverRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountRolloverRecordByRecordIdAction),
            switchMap(action =>
                this.accountingService.findContributorAccountRolloverRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findContributorAccountRolloverRecordByRecordIdSuccessAction(record)),
                        catchError(err => of(findContributorAccountRolloverRecordByRecordIdErrorAction(err)))
                    )
            )
        ));


    findPagedContributorAccountRollovers$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributorAccountRolloversAction),
            switchMap(action =>
                this.accountingService.findPagedContributorAccountRollovers(action.filter, action.page)
                    .pipe(
                        map(result => findPagedContributorAccountRolloversSuccessAction(result)),
                        catchError(err => of(findPagedContributorAccountRolloversErrorAction(err)))
                    )
            )
        ));


    startContributorAccountRolloverTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startContributorAccountRolloverTaskAction),
            switchMap(starter => this.accountingService.startContributorAccountRolloverTask(starter)
                .pipe(
                    concatMap((success: ApplicationSuccess) => [
                        startContributorAccountRolloverTaskSuccessAction(success),
                        navigateToAssignedInboxAction()
                    ]),
                    catchError(err => of(startContributorAccountRolloverTaskErrorAction(err)))
                ))
        )
    );


    completeContributorAccountRolloverTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeContributorAccountRolloverTaskAction),
            switchMap(action => this.accountingService.completeContributorAccountRolloverTask(action.taskId)
                .pipe(
                    concatMap((success: ApplicationSuccess) => [
                        completeContributorAccountRolloverTaskSuccessAction(success),
                        navigateToAssignedInboxAction()
                    ]),
                    catchError(err => of(completeContributorAccountRolloverTaskErrorAction))
                )
            )
        ));


    claimContributorAccountRolloverTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimContributorAccountRolloverTaskAction),
            switchMap(action =>
                this.accountingService.claimContributorAccountRolloverTask(action.taskId)
                    .pipe(
                        concatMap((success: ApplicationSuccess) => [
                            claimContributorAccountRolloverTaskSuccessAction(success),
                            navigateToAssignedInboxAction()
                        ]),
                        catchError(err => of(claimContributorAccountRolloverTaskErrorAction(err)))
                    )
            )
        ));

    releaseContributorAccountRolloverTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseContributorAccountRolloverTaskAction),
            switchMap(action =>
                this.accountingService.releaseContributorAccountRolloverTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['/accounting/contributor-account-rollovers/inbox/assigned']);
                            return releaseContributorAccountRolloverTaskSuccessAction(success);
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


    removeContributorAccountRolloverTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeContributorAccountRolloverTaskAction),
            switchMap(action => this.accountingService.removeContributorAccountRolloverTask(action.taskId, action.body)
                .pipe(
                    concatMap(success => [
                        removeContributorAccountRolloverTaskSuccessAction(success),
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


    updateContributorAccountRollover$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorAccountRolloverAction),
            switchMap(action => this.accountingService.updateContributorAccountRollover(action)
                .pipe(
                    concatMap((rollover: ContributorAccountRollover) => [
                        updateContributorAccountRolloverSuccessAction(rollover)]),
                    withLatestFrom(this.store.pipe(select(selectContributorAccountRollover))),
                    concatMap(([action, rollover]: [TypedAction<any>, ContributorAccountRollover]) => [
                        findContributorAccountRolloverByReferenceNoAction({referenceNo: rollover.referenceNo})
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


    countContributorAccountRolloverTask = createEffect(() => this.action$.pipe(
        ofType(countContributorAccountRolloverTaskAction),
        switchMap(action =>
            this.accountingService.countContributorAccountRolloverTask()
                .pipe(
                    map(result => countContributorAccountRolloverTaskSuccessAction(result)),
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

    // transactions
    findContributorAccountRolloverTransactions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountRolloverTransactionsAction),
            switchMap(rollover => this.accountingService.findContributorAccountRolloverTransactions(rollover)
                .pipe(
                    map((result) => findContributorAccountRolloverTransactionsSuccessAction({transactions: result})),
                    catchError(error => of(findContributorAccountRolloverTransactionsErrorAction(error))))),
        ));


    addContributorAccountRolloverTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributorAccountRolloverTransactionAction),
            switchMap(action => this.accountingService.addContributorAccountRolloverTransaction(action.rollover, action.transaction)
                .pipe(
                    map(success => addContributorAccountRolloverTransactionSuccessAction(success)),
                    catchError(error => of(addContributorAccountRolloverTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorAccountRollover))),
            concatMap(([action, rollover]: [TypedAction<any>, ContributorAccountRollover]) => [
                findContributorAccountRolloverByReferenceNoAction({referenceNo: rollover.referenceNo})
            ])
        ));

    updateContributorAccountRolloverTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorAccountRolloverTransactionAction),
            switchMap(action => this.accountingService.updateContributorAccountRolloverTransaction(action.rollover, action.transaction)
                .pipe(
                    map(success => updateContributorAccountRolloverTransactionSuccessAction(success)),
                    catchError(error => of(updateContributorAccountRolloverTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorAccountRollover))),
            concatMap(([action, rollover]: [TypedAction<any>, ContributorAccountRollover]) => [
                findContributorAccountRolloverByReferenceNoAction({referenceNo: rollover.referenceNo})
            ])
        ));

    deleteContributorAccountRolloverTransaction$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributorAccountRolloverTransactionAction),
            switchMap(action => this.accountingService.deleteContributorAccountRolloverTransaction(action.rollover, action.transaction)
                .pipe(
                    map(success => deleteContributorAccountRolloverTransactionSuccessAction(success)),
                    catchError(error => of(deleteContributorAccountRolloverTransactionErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributorAccountRollover))),
            concatMap(([action, rollover]: [TypedAction<any>, ContributorAccountRollover]) => [
                findContributorAccountRolloverByReferenceNoAction({referenceNo: rollover.referenceNo})
            ])
        ));


    // navigate
    navigateToAssignedInbox$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToAssignedInboxAction),
                tap(() => this.router.navigate(['/accounting/contributor-account-rollovers/inbox/assigned']))
            ),
        {dispatch: false}
    );
    navigateToPooledInbox$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToPooledInboxAction),
                tap(() => this.router.navigate(['/accounting/contributor-account-rollovers/inbox/pooled']))
            ),
        {dispatch: false}
    );

    //  toast
    showSuccessToast$ = createEffect(() =>
            this.action$.pipe(
                ofType(
                    startContributorAccountRolloverTaskSuccessAction,
                    completeContributorAccountRolloverTaskSuccessAction,
                    claimContributorAccountRolloverTaskSuccessAction,
                    releaseContributorAccountRolloverTaskSuccessAction),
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
                    startContributorAccountRolloverTaskErrorAction),
                delay(500),
                tap((action) => {
                    console.log('showError');
                    this.toastService.showError('Error', action.message);
                })
            ),
        {dispatch: false}
    );
}
