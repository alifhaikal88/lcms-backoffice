import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {AccountingService} from '@app/services/accounting.service';
import {MonthlyClosing} from '@app/shared/models/monthly-closing.model';
import {selectMonthlyClosing} from '@app/accounting/monthly-closings/store/monthly-closing.selector';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/state/toast.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {
    claimMonthlyClosingTaskAction,
    claimMonthlyClosingTaskSuccessAction,
    completeMonthlyClosingTaskAction,
    completeMonthlyClosingTaskSuccessAction,
    countAssignedMonthlyClosingAction,
    countAssignedMonthlyClosingSuccessAction,
    countPooledMonthlyClosingAction,
    countPooledMonthlyClosingSuccessAction,
    findAssignedMonthlyClosingsAction,
    findAssignedMonthlyClosingsSuccessAction,
    findMonthlyClosingByReferenceNoAction,
    findMonthlyClosingByReferenceNoErrorAction,
    findMonthlyClosingByReferenceNoSuccessAction,
    findMonthlyClosingRecordByRecordIdAction,
    findMonthlyClosingRecordByRecordIdSuccessAction,
    findMonthlyClosingTaskByTaskIdAction,
    findMonthlyClosingTaskByTaskIdSuccessAction,
    findPagedMonthlyClosingsAction,
    findPagedMonthlyClosingsSuccessAction,
    findPooledMonthlyClosingsAction,
    findPooledMonthlyClosingsSuccessAction,
    findRecordMonthlyClosingsAction,
    findRecordMonthlyClosingsSuccessAction,
    releaseMonthlyClosingTaskAction,
    releaseMonthlyClosingTaskSuccessAction,
    removeMonthlyClosingTaskAction,
    removeMonthlyClosingTaskSuccessAction,
    startMonthlyClosingTaskAction,
    startMonthlyClosingTaskSuccessAction,
    updateMonthlyClosingAction,
    updateMonthlyClosingSuccessAction
} from "@app/accounting/monthly-closings/store/monthly-closing.action";

@Injectable()
export class MonthlyClosingEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private accountingService: AccountingService) {
    }

    findMonthlyClosingByReferenceNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findMonthlyClosingByReferenceNoAction),
            switchMap(action => this.accountingService.findMonthlyClosingByReferenceNo(action.referenceNo)
                .pipe(
                    map(result => findMonthlyClosingByReferenceNoSuccessAction(result)),
                    catchError(err => of(
                        findMonthlyClosingByReferenceNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedMonthlyClosingTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedMonthlyClosingsAction),
            switchMap(action => this.accountingService.findAssignedMonthlyClosings(action.filter, action.page)
                .pipe(
                    map(result => findAssignedMonthlyClosingsSuccessAction(result)),
                    catchError(err => of(
                        findMonthlyClosingByReferenceNoErrorAction(err),
                    ))))
        )
    );

    findPooledMonthlyClosingTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledMonthlyClosingsAction),
            switchMap(action => this.accountingService.findPooledMonthlyClosings(action.filter, action.page)
                .pipe(
                    map(result => findPooledMonthlyClosingsSuccessAction(result)),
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

    findMonthlyClosingTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findMonthlyClosingTaskByTaskIdAction),
            switchMap(action => this.accountingService.findMonthlyClosingTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findMonthlyClosingTaskByTaskIdSuccessAction(task)),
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

    findMonthlyClosingRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findMonthlyClosingRecordByRecordIdAction),
            switchMap(action =>
                this.accountingService.findMonthlyClosingRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findMonthlyClosingRecordByRecordIdSuccessAction(record)),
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

    findRecordMonthlyClosings$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordMonthlyClosingsAction),
            switchMap(action =>
                this.accountingService.findRecordMonthlyClosings(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordMonthlyClosingsSuccessAction(result)),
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

    findPagedMonthlyClosings$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedMonthlyClosingsAction),
            switchMap(action =>
                this.accountingService.findPagedMonthlyClosings(action.filter, action.page)
                    .pipe(
                        map(result => findPagedMonthlyClosingsSuccessAction(result)),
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


    startMonthlyClosingTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startMonthlyClosingTaskAction),
            switchMap(starter => this.accountingService.startMonthlyClosingTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['accounting/monthly-closings/workflow/task', success.result]);
                        // this.router.navigate(['accounting/monthly-closings/inbox/assigned', success.result]);
                        return startMonthlyClosingTaskSuccessAction(success);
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


    completeMonthlyClosingTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeMonthlyClosingTaskAction),
            switchMap(action => this.accountingService.completeMonthlyClosingTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['accounting/monthly-closings/inbox/assigned']);
                        return completeMonthlyClosingTaskSuccessAction(success);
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


    claimMonthlyClosingTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimMonthlyClosingTaskAction),
            switchMap(action =>
                this.accountingService.claimMonthlyClosingTask(action.taskId)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['accounting/monthly-closings/inbox/assigned']);
                            return claimMonthlyClosingTaskSuccessAction(success);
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

    releaseMonthlyClosingTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseMonthlyClosingTaskAction),
            switchMap(action =>
                this.accountingService.releaseMonthlyClosingTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['accounting/mnthly-closings/inbox/assigned']);
                            return releaseMonthlyClosingTaskSuccessAction(success);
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


    removeMonthlyClosingTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeMonthlyClosingTaskAction),
            switchMap(action => this.accountingService.removeMonthlyClosingTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['accounting/mnthly-closings/inbox/assigned']);
                        return removeMonthlyClosingTaskSuccessAction(success);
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


    updateMonthlyClosing$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateMonthlyClosingAction),
            switchMap(action => this.accountingService.updateMonthlyClosing(action)
                .pipe(
                    concatMap((journal: MonthlyClosing) => [
                        updateMonthlyClosingSuccessAction(journal)]),
                    withLatestFrom(this.store.pipe(select(selectMonthlyClosing))),
                    concatMap(([action, journal]: [TypedAction<any>, MonthlyClosing]) => [
                        findMonthlyClosingByReferenceNoAction({referenceNo: journal.referenceNo})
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


    countAssignedMonthlyClosingTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedMonthlyClosingAction),
        switchMap(action =>
            this.accountingService.countAssignedMonthlyClosingTask()
                .pipe(
                    map(result => countAssignedMonthlyClosingSuccessAction({count: result})),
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

    countPooledMonthlyClosingTask = createEffect(() => this.action$.pipe(
        ofType(countPooledMonthlyClosingAction),
        switchMap(() =>
            this.accountingService.countPooledMonthlyClosingTask()
                .pipe(
                    map(result => countPooledMonthlyClosingSuccessAction({count: result})),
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

    // findMonthlyClosingTransactions$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(findMonthlyClosingTransactionsAction),
    //         switchMap(journal => this.accountingService.findMonthlyClosingTransactions(journal)
    //             .pipe(
    //                 map((result) => findMonthlyClosingTransactionsSuccessAction({transactions: result})),
    //                 catchError(error => of(findMonthlyClosingTransactionsErrorAction(error))))),
    //     ));
    //
    //
    // addMonthlyClosingTransaction$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(addMonthlyClosingTransactionAction),
    //         switchMap(action => this.accountingService.addMonthlyClosingTransaction(action.journal, action.transaction)
    //             .pipe(
    //                 map(success => addMonthlyClosingTransactionSuccessAction(success)),
    //                 catchError(error => of(addMonthlyClosingTransactionErrorAction(error)))
    //             )
    //         ),
    //         withLatestFrom(this.store.pipe(select(selectMonthlyClosing))),
    //         concatMap(([action, journal]: [TypedAction<any>, MonthlyClosing]) => [
    //             findMonthlyClosingByReferenceNoAction({referenceNo: journal.referenceNo})
    //         ])
    //     ));
    //
    // updateMonthlyClosingTransaction$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(updateMonthlyClosingTransactionAction),
    //         switchMap(action => this.accountingService.updateMonthlyClosingTransaction(action.journal, action.transaction)
    //             .pipe(
    //                 map(success => updateMonthlyClosingTransactionSuccessAction(success)),
    //                 catchError(error => of(updateMonthlyClosingTransactionErrorAction(error)))
    //             )
    //         ),
    //         withLatestFrom(this.store.pipe(select(selectMonthlyClosing))),
    //         concatMap(([action, journal]: [TypedAction<any>, MonthlyClosing]) => [
    //             findMonthlyClosingByReferenceNoAction({referenceNo: journal.referenceNo})
    //         ])
    //     ));
    //
    // deleteMonthlyClosingTransaction$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(deleteMonthlyClosingTransactionAction),
    //         switchMap(action => this.accountingService.deleteMonthlyClosingTransaction(action.journal, action.transaction)
    //             .pipe(
    //                 map(success => deleteMonthlyClosingTransactionSuccessAction(success)),
    //                 catchError(error => of(deleteMonthlyClosingTransactionErrorAction(error)))
    //             )
    //         ),
    //         withLatestFrom(this.store.pipe(select(selectMonthlyClosing))),
    //         concatMap(([action, journal]: [TypedAction<any>, MonthlyClosing]) => [
    //             findMonthlyClosingByReferenceNoAction({referenceNo: journal.referenceNo})
    //         ])
    //     ));
}
