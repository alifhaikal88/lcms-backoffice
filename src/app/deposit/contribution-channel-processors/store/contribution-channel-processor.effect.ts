import {Injectable} from "@angular/core";
import {Actions, createEffect, ofType} from "@ngrx/effects";
import {Router} from "@angular/router";
import {select, Store} from "@ngrx/store";
import {DepositService} from "@app/services/deposit.service";
import {lookupContributorsErrorAction} from "@app/registry/contributors/state/contributor.action";
import {catchError, concatMap, map, switchMap, withLatestFrom} from "rxjs/operators";
import {of} from "rxjs";
import {
    draftContributionChannelProcessorAction,
    draftContributionChannelProcessorSuccessAction,
    findContributionChannelProcessorByUuidAction,
    findContributionChannelProcessorByUuidErrorAction,
    findContributionChannelProcessorByUuidSuccessAction,
    findContributionChannelProcessorLogsAction,
    findContributionChannelProcessorLogsErrorAction,
    findContributionChannelProcessorLogsSuccessAction, findContributionChannelProcessorSummariesAction,
    findContributionChannelProcessorSummariesErrorAction,
    findContributionChannelProcessorSummariesSuccessAction,
    findContributionChannelProcessorTransactionsAction,
    findContributionChannelProcessorTransactionsErrorAction,
    findContributionChannelProcessorTransactionsSuccessAction,
    findPagedContributionChannelProcessorsAction,
    findPagedContributionChannelProcessorsSuccessAction,
    findRecentContributionChannelProcessorsAction,
    findRecentContributionChannelProcessorsSuccessAction,
    findRejectedContributionsAction,
    findRejectedContributionsErrorAction,
    findRejectedContributionsSuccessAction,
    findTodayContributionChannelProcessorsAction,
    findTodayContributionChannelProcessorsSuccessAction,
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
import {toastSuccessAction} from "@app/shared/state/toast.action";
import {TypedAction} from "@ngrx/store/src/models";
import {
    selectContributionChannelProcessor
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.selector";
import {ContributionChannelProcessor} from "@app/shared/models/contribution-channel-processor.model";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {
    startContributorJournalTaskSuccessAction
} from "@app/accounting/contributor-journals/store/contributor-journal.action";

@Injectable()
export class ContributionChannelProcessorEffects {

    constructor(private action$: Actions,
                private router: Router,
                private store: Store<any>,
                private depositService: DepositService) {
    }

    findRecentContributionChannelProcessors$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRecentContributionChannelProcessorsAction),
            switchMap(action => this.depositService.findRecentContributionChannelProcessors()
                .pipe(
                    map((processors) => findRecentContributionChannelProcessorsSuccessAction({processors: processors})),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
        ));

    findTodayContributionChannelProcessors$ = createEffect(() =>
        this.action$.pipe(
            ofType(findTodayContributionChannelProcessorsAction),
            switchMap(action => this.depositService.findTodayContributionChannelProcessors()
                .pipe(
                    map((processors) => findTodayContributionChannelProcessorsSuccessAction({processors: processors})),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
        ));

    findPagedContributionChannelProcessors$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributionChannelProcessorsAction),
            switchMap(action => this.depositService.findPagedContributionChannelProcessors(action.filter, action.page)
                .pipe(
                    map((result) => findPagedContributionChannelProcessorsSuccessAction(result)),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
        ));

    findContributionChannelProcessorByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionChannelProcessorByUuidAction),
            switchMap(action => this.depositService.findContributionChannelProcessorByUuid(action.uuid)
                .pipe(
                    map((processor) => findContributionChannelProcessorByUuidSuccessAction(processor)),
                    catchError(error => of(findContributionChannelProcessorByUuidErrorAction(error)))
                )
            ),
        ));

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
