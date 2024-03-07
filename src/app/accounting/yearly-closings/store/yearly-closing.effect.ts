import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {AccountingService} from '@app/services/accounting.service';
import {YearlyClosing} from '@app/shared/models/yearly-closing.model';
import {selectYearlyClosing} from '@app/accounting/yearly-closings/store/yearly-closing.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/state/toast.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {
    claimYearlyClosingTaskAction,
    claimYearlyClosingTaskSuccessAction,
    completeYearlyClosingTaskAction,
    completeYearlyClosingTaskSuccessAction,
    countAssignedYearlyClosingAction,
    countAssignedYearlyClosingSuccessAction,
    countPooledYearlyClosingAction,
    countPooledYearlyClosingSuccessAction,
    findAssignedYearlyClosingsAction,
    findAssignedYearlyClosingsSuccessAction,
    findYearlyClosingByReferenceNoAction,
    findYearlyClosingByReferenceNoErrorAction,
    findYearlyClosingByReferenceNoSuccessAction,
    findYearlyClosingRecordByRecordIdAction,
    findYearlyClosingRecordByRecordIdSuccessAction,
    findYearlyClosingTaskByTaskIdAction,
    findYearlyClosingTaskByTaskIdSuccessAction,
    findPagedYearlyClosingsAction,
    findPagedYearlyClosingsSuccessAction,
    findPooledYearlyClosingsAction,
    findPooledYearlyClosingsSuccessAction,
    findRecordYearlyClosingsAction,
    findRecordYearlyClosingsSuccessAction,
    releaseYearlyClosingTaskAction,
    releaseYearlyClosingTaskSuccessAction,
    removeYearlyClosingTaskAction,
    removeYearlyClosingTaskSuccessAction,
    startYearlyClosingTaskAction,
    startYearlyClosingTaskSuccessAction,
    updateYearlyClosingAction,
    updateYearlyClosingSuccessAction
} from "@app/accounting/yearly-closings/store/yearly-closing.action";

@Injectable()
export class YearlyClosingEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private accountingService: AccountingService) {
    }

    findYearlyClosingByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findYearlyClosingByReferenceNoAction),
            switchMap(action => this.accountingService.findYearlyClosingByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findYearlyClosingByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findYearlyClosingByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedYearlyClosingTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedYearlyClosingsAction),
            switchMap(action => this.accountingService.findAssignedYearlyClosings(action.filter, action.page)
                .pipe(
                    map(result => findAssignedYearlyClosingsSuccessAction(result)),
                    catchError(err => of(
                        findYearlyClosingByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledYearlyClosingTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledYearlyClosingsAction),
            switchMap(action => this.accountingService.findPooledYearlyClosings(action.filter, action.page)
                .pipe(
                    map(result => findPooledYearlyClosingsSuccessAction(result)),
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

    findYearlyClosingTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findYearlyClosingTaskByTaskIdAction),
            switchMap(action => this.accountingService.findYearlyClosingTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findYearlyClosingTaskByTaskIdSuccessAction(task)),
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

    findYearlyClosingRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findYearlyClosingRecordByRecordIdAction),
            switchMap(action =>
                this.accountingService.findYearlyClosingRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findYearlyClosingRecordByRecordIdSuccessAction(record)),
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

    findRecordYearlyClosings$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordYearlyClosingsAction),
            switchMap(action =>
                this.accountingService.findRecordYearlyClosings(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordYearlyClosingsSuccessAction(result)),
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

    findPagedYearlyClosings$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedYearlyClosingsAction),
            switchMap(action =>
                this.accountingService.findPagedYearlyClosings(action.filter, action.page)
                    .pipe(
                        map(result => findPagedYearlyClosingsSuccessAction(result)),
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


    startYearlyClosingTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startYearlyClosingTaskAction),
            switchMap(starter => this.accountingService.startYearlyClosingTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['accounting/yearly-closings/workflow/task', success.result]);
                        // this.router.navigate(['accounting/yearly-closings/inbox/assigned', success.result]);
                        return startYearlyClosingTaskSuccessAction(success);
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


    completeYearlyClosingTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeYearlyClosingTaskAction),
            switchMap(action => this.accountingService.completeYearlyClosingTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['accounting/yearly-closings/inbox/assigned']);
                        return completeYearlyClosingTaskSuccessAction(success);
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


    claimYearlyClosingTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimYearlyClosingTaskAction),
            switchMap(action =>
                this.accountingService.claimYearlyClosingTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['accounting/yearly-closings/inbox/assigned']);
                            return claimYearlyClosingTaskSuccessAction(success);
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

    releaseYearlyClosingTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseYearlyClosingTaskAction),
            switchMap(action =>
                this.accountingService.releaseYearlyClosingTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['accounting/yearly-closings/inbox/assigned']);
                            return releaseYearlyClosingTaskSuccessAction(success);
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


    removeYearlyClosingTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeYearlyClosingTaskAction),
            switchMap(action => this.accountingService.removeYearlyClosingTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['accounting/yearly-closings/inbox/assigned']);
                        return removeYearlyClosingTaskSuccessAction(success);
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


    updateYearlyClosing$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateYearlyClosingAction),
            switchMap(action => this.accountingService.updateYearlyClosing(action)
                .pipe(
                    concatMap((journal: YearlyClosing) => [
                        updateYearlyClosingSuccessAction(journal)]),
                    withLatestFrom(this.store.pipe(select(selectYearlyClosing))),
                    concatMap(([action, journal]: [TypedAction<any>, YearlyClosing]) => [
                        findYearlyClosingByReferenceNoAction({referenceNo: journal.referenceNo})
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


    countAssignedYearlyClosingTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedYearlyClosingAction),
        switchMap(action =>
            this.accountingService.countAssignedYearlyClosingTask()
                .pipe(
                    map(result => countAssignedYearlyClosingSuccessAction({count: result})),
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

    countPooledYearlyClosingTask = createEffect(() => this.action$.pipe(
        ofType(countPooledYearlyClosingAction),
        switchMap(() =>
            this.accountingService.countPooledYearlyClosingTask()
                .pipe(
                    map(result => countPooledYearlyClosingSuccessAction({count: result})),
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

    // findYearlyClosingTransactions$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(findYearlyClosingTransactionsAction),
    //         switchMap(journal => this.accountingService.findYearlyClosingTransactions(journal)
    //             .pipe(
    //                 map((result) => findYearlyClosingTransactionsSuccessAction({transactions: result})),
    //                 catchError(error => of(findYearlyClosingTransactionsErrorAction(error))))),
    //     ));
    //
    //
    // addYearlyClosingTransaction$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(addYearlyClosingTransactionAction),
    //         switchMap(action => this.accountingService.addYearlyClosingTransaction(action.journal, action.transaction)
    //             .pipe(
    //                 map(success => addYearlyClosingTransactionSuccessAction(success)),
    //                 catchError(error => of(addYearlyClosingTransactionErrorAction(error)))
    //             )
    //         ),
    //         withLatestFrom(this.store.pipe(select(selectYearlyClosing))),
    //         concatMap(([action, journal]: [TypedAction<any>, YearlyClosing]) => [
    //             findYearlyClosingByReferenceNoAction({referenceNo: journal.referenceNo})
    //         ])
    //     ));
    //
    // updateYearlyClosingTransaction$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(updateYearlyClosingTransactionAction),
    //         switchMap(action => this.accountingService.updateYearlyClosingTransaction(action.journal, action.transaction)
    //             .pipe(
    //                 map(success => updateYearlyClosingTransactionSuccessAction(success)),
    //                 catchError(error => of(updateYearlyClosingTransactionErrorAction(error)))
    //             )
    //         ),
    //         withLatestFrom(this.store.pipe(select(selectYearlyClosing))),
    //         concatMap(([action, journal]: [TypedAction<any>, YearlyClosing]) => [
    //             findYearlyClosingByReferenceNoAction({referenceNo: journal.referenceNo})
    //         ])
    //     ));
    //
    // deleteYearlyClosingTransaction$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(deleteYearlyClosingTransactionAction),
    //         switchMap(action => this.accountingService.deleteYearlyClosingTransaction(action.journal, action.transaction)
    //             .pipe(
    //                 map(success => deleteYearlyClosingTransactionSuccessAction(success)),
    //                 catchError(error => of(deleteYearlyClosingTransactionErrorAction(error)))
    //             )
    //         ),
    //         withLatestFrom(this.store.pipe(select(selectYearlyClosing))),
    //         concatMap(([action, journal]: [TypedAction<any>, YearlyClosing]) => [
    //             findYearlyClosingByReferenceNoAction({referenceNo: journal.referenceNo})
    //         ])
    //     ));
}
