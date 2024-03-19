import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {select, Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {AppState} from '@app/core/core.state';
import {DepositService} from '@app/services/deposit.service';
import {ContributionChannelProcessor} from '@app/shared/models/contribution-channel-processor.model';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {toastErrorAction} from '@app/shared/store/toast.action';
import {TypedAction} from '@ngrx/store/src/models';
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {
    selectContributionChannelProcessor
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.selector";
import {
    claimContributionChannelProcessorTaskAction,
    claimContributionChannelProcessorTaskSuccessAction,
    completeContributionChannelProcessorTaskAction,
    completeContributionChannelProcessorTaskSuccessAction,
    countAssignedContributionChannelProcessorAction,
    countAssignedContributionChannelProcessorSuccessAction,
    countPooledContributionChannelProcessorAction,
    countPooledContributionChannelProcessorSuccessAction,
    findAssignedContributionChannelProcessorsAction,
    findAssignedContributionChannelProcessorsSuccessAction,
    findContributionChannelProcessorByUuidAction,
    findContributionChannelProcessorByUuidErrorAction,
    findContributionChannelProcessorByUuidSuccessAction,
    findContributionChannelProcessorRecordByRecordIdAction,
    findContributionChannelProcessorRecordByRecordIdSuccessAction,
    findContributionChannelProcessorTaskByTaskIdAction,
    findContributionChannelProcessorTaskByTaskIdSuccessAction,
    findPagedContributionChannelProcessorsAction,
    findPagedContributionChannelProcessorsSuccessAction,
    findPooledContributionChannelProcessorsAction,
    findPooledContributionChannelProcessorsSuccessAction,
    findRecordContributionChannelProcessorsAction,
    findRecordContributionChannelProcessorsSuccessAction,
    releaseContributionChannelProcessorTaskAction,
    releaseContributionChannelProcessorTaskSuccessAction,
    removeContributionChannelProcessorTaskAction,
    removeContributionChannelProcessorTaskSuccessAction,
    startContributionChannelProcessorTaskAction,
    startContributionChannelProcessorTaskSuccessAction,
    updateContributionChannelProcessorAction,
    updateContributionChannelProcessorSuccessAction,
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";
import {
    draftContributionChannelProcessorAction,
    findContributionChannelProcessorLogsAction,
    findContributionChannelProcessorLogsErrorAction,
    findContributionChannelProcessorLogsSuccessAction,
    findContributionChannelProcessorSummariesAction,
    findContributionChannelProcessorSummariesErrorAction,
    findContributionChannelProcessorSummariesSuccessAction,
    findContributionChannelProcessorTransactionsAction,
    findContributionChannelProcessorTransactionsErrorAction,
    findContributionChannelProcessorTransactionsSuccessAction,
    findRejectedContributionsAction,
    findRejectedContributionsErrorAction,
    findRejectedContributionsSuccessAction,
    flipContributionChannelProcessorAction,
    flipContributionChannelProcessorSuccessAction,
    flushContributionChannelProcessorAction,
    flushContributionChannelProcessorSuccessAction,
    generateContributionChannelProcessorAction,
    generateContributionChannelProcessorSuccessAction,
    processContributionChannelProcessorAction,
    processContributionChannelProcessorSuccessAction,
    recalculateContributionChannelProcessorAction,
    recalculateContributionChannelProcessorSuccessAction,
    resolveContributionChannelProcessorAction,
    resolveContributionChannelProcessorSuccessAction,
    scrubContributionChannelProcessorAction,
    scrubContributionChannelProcessorSuccessAction,
    validateContributionChannelProcessorAction,
    validateContributionChannelProcessorSuccessAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";
import {
    startContributorJournalTaskSuccessAction
} from "@app/accounting/contributor-journals/store/contributor-journal.action";
import {lookupContributorsErrorAction} from "@app/registry/contributors/store/contributor.action";

@Injectable()
export class ContributionChannelProcessorEffects {
    constructor(private action$: Actions,
                private router: Router,
                private store: Store<AppState>,
                private depositService: DepositService) {
    }

    findContributionChannelProcessorByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionChannelProcessorByUuidAction),
            switchMap(action => this.depositService.findContributionChannelProcessorByUuid(action.uuid)
                .pipe(
                    map(result => findContributionChannelProcessorByUuidSuccessAction(result)),
                    catchError(err => of(
                        findContributionChannelProcessorByUuidErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    findAssignedContributionChannelProcessorTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAssignedContributionChannelProcessorsAction),
            switchMap(action => this.depositService.findAssignedContributionChannelProcessors(action.filter, action.page)
                .pipe(
                    map(result => findAssignedContributionChannelProcessorsSuccessAction(result)),
                    catchError(err => of(
                        findContributionChannelProcessorByUuidErrorAction(err),
                    ))))
        )
    );

    findPooledContributionChannelProcessorTasks$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPooledContributionChannelProcessorsAction),
            switchMap(action => this.depositService.findPooledContributionChannelProcessors(action.filter, action.page)
                .pipe(
                    map(result => findPooledContributionChannelProcessorsSuccessAction(result)),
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

    findContributionChannelProcessorTaskByTaskId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionChannelProcessorTaskByTaskIdAction),
            switchMap(action => this.depositService.findContributionChannelProcessorTaskByTaskId(action.taskId)
                .pipe(
                    map(task => findContributionChannelProcessorTaskByTaskIdSuccessAction(task)),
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

    findContributionChannelProcessorRecordByRecordId = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionChannelProcessorRecordByRecordIdAction),
            switchMap(action =>
                this.depositService.findContributionChannelProcessorRecordByRecordId(action.recordId)
                    .pipe(
                        map(record => findContributionChannelProcessorRecordByRecordIdSuccessAction(record)),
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

    findRecordContributionChannelProcessors$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecordContributionChannelProcessorsAction),
            switchMap(action =>
                this.depositService.findRecordContributionChannelProcessors(
                    action.filter,
                    action.page,
                    action.flowState,
                    action.fromDate,
                    action.toDate
                ).pipe(
                    map(result => findRecordContributionChannelProcessorsSuccessAction(result)),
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

    findPagedContributionChannelProcessors$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributionChannelProcessorsAction),
            switchMap(action =>
                this.depositService.findPagedContributionChannelProcessors(action.filter, action.page)
                    .pipe(
                        map(result => findPagedContributionChannelProcessorsSuccessAction(result)),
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


    startContributionChannelProcessorTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(startContributionChannelProcessorTaskAction),
            switchMap(starter => this.depositService.startContributionChannelProcessorTask(starter)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['deposit/contribution-channel-processors/workflow/task', success.result]);
                        // this.router.navigate(['deposit/contribution-channel-processors/inbox/assigned', success.result]);
                        return startContributionChannelProcessorTaskSuccessAction(success);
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


    completeContributionChannelProcessorTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(completeContributionChannelProcessorTaskAction),
            switchMap(action => this.depositService.completeContributionChannelProcessorTask(action.taskId)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['deposit/contribution-channel-processors/inbox/assigned']);
                        return completeContributionChannelProcessorTaskSuccessAction(success);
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


    claimContributionChannelProcessorTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(claimContributionChannelProcessorTaskAction),
            switchMap(action =>
                this.depositService.claimContributionChannelProcessorTask(action.taskIds)
                    .pipe(
                        map((success: ApplicationSuccess) => {
                            this.router.navigate(['deposit/contribution-channel-processor-tasks/assigned']);
                            return claimContributionChannelProcessorTaskSuccessAction(success);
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

    releaseContributionChannelProcessorTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(releaseContributionChannelProcessorTaskAction),
            switchMap(action =>
                this.depositService.releaseContributionChannelProcessorTask(action.taskId)
                    .pipe(
                        map(success => {
                            this.router.navigate(['deposit/contribution-channel-processor-tasks/assigned']);
                            return releaseContributionChannelProcessorTaskSuccessAction(success);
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


    removeContributionChannelProcessorTask$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeContributionChannelProcessorTaskAction),
            switchMap(action => this.depositService.removeContributionChannelProcessorTask(action.taskId, action.body)
                .pipe(
                    map(success => {
                        this.router.navigate(['deposit/contribution-channel-processor-tasks/assigned']);
                        return removeContributionChannelProcessorTaskSuccessAction(success);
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


    updateContributionChannelProcessor$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributionChannelProcessorAction),
            switchMap(action => this.depositService.updateContributionChannelProcessor(action)
                .pipe(
                    concatMap((processor: ContributionChannelProcessor) => [
                        updateContributionChannelProcessorSuccessAction(processor)]),
                    withLatestFrom(this.store.pipe(select(selectContributionChannelProcessor))),
                    concatMap(([action, processor]: [TypedAction<any>, ContributionChannelProcessor]) => [
                        findContributionChannelProcessorByUuidAction({uuid: processor.uuid})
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


    countAssignedContributionChannelProcessorTask = createEffect(() => this.action$.pipe(
        ofType(countAssignedContributionChannelProcessorAction),
        switchMap(action =>
            this.depositService.countAssignedContributionChannelProcessorTask()
                .pipe(
                    map(result => countAssignedContributionChannelProcessorSuccessAction({count: result})),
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

    countPooledContributionChannelProcessorTask = createEffect(() => this.action$.pipe(
        ofType(countPooledContributionChannelProcessorAction),
        switchMap(() =>
            this.depositService.countPooledContributionChannelProcessorTask()
                .pipe(
                    map(result => countPooledContributionChannelProcessorSuccessAction({count: result})),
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


    // related

    // contributions
    findRejectedContributions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRejectedContributionsAction),
            switchMap((processor) => this.depositService.findRejectedContributions(processor)
                .pipe(
                    map((contributions) => findRejectedContributionsSuccessAction({contributions})),
                    catchError(error => of(findRejectedContributionsErrorAction(error)))
                )
            ),
        ));

    // summaries
    findContributionChannelProcessorSummaries$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionChannelProcessorSummariesAction),
            switchMap((processor) => this.depositService.findContributionsByContributionChannelProcessorSummaries(processor)
                .pipe(
                    map((summaries) => findContributionChannelProcessorSummariesSuccessAction({summaries})),
                    catchError(error => of(findContributionChannelProcessorSummariesErrorAction(error)))
                )
            ),
        ));

    // transactions
    findContributionChannelProcessorTransactions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionChannelProcessorTransactionsAction),
            switchMap((processor) => this.depositService.findContributionsByContributionChannelProcessorTransactions(processor)
                .pipe(
                    map((transactions) => findContributionChannelProcessorTransactionsSuccessAction({transactions})),
                    catchError(error => of(findContributionChannelProcessorTransactionsErrorAction(error)))
                )
            ),
        ));

    // logs
    findContributionChannelProcessorLogs$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionChannelProcessorLogsAction),
            switchMap((processor) => this.depositService.findContributionsByContributionChannelProcessorLogs(processor)
                .pipe(
                    map((logs) => findContributionChannelProcessorLogsSuccessAction({logs})),
                    catchError(error => of(findContributionChannelProcessorLogsErrorAction(error)))
                )
            ),
        ));

    // business

    draftContributionChannelProcessor$ = createEffect(() =>
        this.action$.pipe(
            ofType(draftContributionChannelProcessorAction),
            switchMap(processor => this.depositService.draftContributionChannelProcessor(processor)
                .pipe(
                    map((success: ApplicationSuccess) => {
                        this.router.navigate(['deposit/contribution-channel-processors', success.result]);
                        return startContributorJournalTaskSuccessAction(success);
                    }),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
        ));

    resolveContributionChannelProcessor$ = createEffect(() =>
        this.action$.pipe(
            ofType(resolveContributionChannelProcessorAction),
            switchMap(processor => this.depositService.resolveContributionChannelProcessor(processor)
                .pipe(
                    concatMap((success) => [
                        resolveContributionChannelProcessorSuccessAction(success),
                    ]),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionChannelProcessor))),
            concatMap(([action, processor]: [TypedAction<any>, ContributionChannelProcessor]) => [
                findContributionChannelProcessorByUuidAction({uuid: processor.uuid})
            ]),
        ));

    validateContributionChannelProcessor$ = createEffect(() =>
        this.action$.pipe(
            ofType(validateContributionChannelProcessorAction),
            switchMap(processor => this.depositService.validateContributionChannelProcessor(processor)
                .pipe(
                    map((success) => validateContributionChannelProcessorSuccessAction(success)),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionChannelProcessor))),
            concatMap(([action, processor]: [TypedAction<any>, ContributionChannelProcessor]) => [
                findContributionChannelProcessorByUuidAction({uuid: processor.uuid})
            ]),
        ));

    flipContributionChannelProcessor$ = createEffect(() =>
        this.action$.pipe(
            ofType(flipContributionChannelProcessorAction),
            switchMap(processor => this.depositService.flipContributionChannelProcessor(processor)
                .pipe(
                    map((success) => flipContributionChannelProcessorSuccessAction(success)),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionChannelProcessor))),
            concatMap(([action, processor]: [TypedAction<any>, ContributionChannelProcessor]) => [
                findContributionChannelProcessorByUuidAction({uuid: processor.uuid})
            ]),
        ));

    recalculateContributionChannelProcessor$ = createEffect(() =>
        this.action$.pipe(
            ofType(recalculateContributionChannelProcessorAction),
            switchMap(processor => this.depositService.recalculateContributionChannelProcessor(processor)
                .pipe(
                    map((success) => recalculateContributionChannelProcessorSuccessAction(success)),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionChannelProcessor))),
            concatMap(([action, processor]: [TypedAction<any>, ContributionChannelProcessor]) => [
                findContributionChannelProcessorByUuidAction({uuid: processor.uuid})
            ]),
        ));

    generateContributionChannelProcessor$ = createEffect(() =>
        this.action$.pipe(
            ofType(generateContributionChannelProcessorAction),
            switchMap(processor => this.depositService.generateContributionChannelProcessor(processor)
                .pipe(
                    map((success) => generateContributionChannelProcessorSuccessAction(success)),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionChannelProcessor))),
            concatMap(([action, processor]: [TypedAction<any>, ContributionChannelProcessor]) => [
                findContributionChannelProcessorByUuidAction({uuid: processor.uuid})
            ]),
        ));

    scrubContributionChannelProcessor$ = createEffect(() =>
        this.action$.pipe(
            ofType(scrubContributionChannelProcessorAction),
            switchMap(processor => this.depositService.scrubContributionChannelProcessor(processor)
                .pipe(
                    map((success) => scrubContributionChannelProcessorSuccessAction(success)),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionChannelProcessor))),
            concatMap(([action, processor]: [TypedAction<any>, ContributionChannelProcessor]) => [
                findContributionChannelProcessorByUuidAction({uuid: processor.uuid})
            ]),
        ));

    flushContributionChannelProcessor$ = createEffect(() =>
        this.action$.pipe(
            ofType(flushContributionChannelProcessorAction),
            switchMap(processor => this.depositService.flushContributionChannelProcessor(processor)
                .pipe(
                    map((success) => flushContributionChannelProcessorSuccessAction(success)),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionChannelProcessor))),
            concatMap(([action, processor]: [TypedAction<any>, ContributionChannelProcessor]) => [
                findContributionChannelProcessorByUuidAction({uuid: processor.uuid})
            ]),
        ));

    processContributionChannelProcessor$ = createEffect(() =>
        this.action$.pipe(
            ofType(processContributionChannelProcessorAction),
            switchMap(processor => this.depositService.processContributionChannelProcessor(processor)
                .pipe(
                    map((success) => processContributionChannelProcessorSuccessAction(success)),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionChannelProcessor))),
            concatMap(([action, processor]: [TypedAction<any>, ContributionChannelProcessor]) => [
                findContributionChannelProcessorByUuidAction({uuid: processor.uuid})
            ]),
        ));

}

