import {Injectable} from "@angular/core";
import {act, Actions, createEffect, ofType} from "@ngrx/effects";
import {Router} from "@angular/router";
import {select, Store} from "@ngrx/store";
import {DepositService} from "@app/services/deposit.service";
import {
    lookupContributorsAction, lookupContributorsErrorAction,
    lookupContributorsSuccessAction
} from "@app/registry/contributors/state/contributor.action";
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
    findContributionChannelProcessorLogsSuccessAction,
    findPagedContributionChannelProcessorsAction,
    findPagedContributionChannelProcessorsSuccessAction,
    findRecentContributionChannelProcessorsAction,
    findRecentContributionChannelProcessorsSuccessAction,
    findTodayContributionChannelProcessorsAction,
    findTodayContributionChannelProcessorsSuccessAction,
    flushContributionChannelProcessorAction,
    flushContributionChannelProcessorSuccessAction,
    generateContributionChannelProcessorAction,
    generateContributionChannelProcessorSuccessAction,
    resolveContributionChannelProcessorAction,
    resolveContributionChannelProcessorSuccessAction,
    scrubContributionChannelProcessorAction,
    scrubContributionChannelProcessorSuccessAction,
    validateContributionChannelProcessorAction,
    validateContributionChannelProcessorSuccessAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";
import {toastSuccessAction} from "@app/shared/state/toast.action";
import {selectContributorJournal} from "@app/registry/contributor-journals/store/contributor-journal.selector";
import {TypedAction} from "@ngrx/store/src/models";
import {ContributorJournal} from "@app/shared/models/contributor-journal.model";
import {
    findContributorJournalByReferenceNoAction
} from "@app/registry/contributor-journals/store/contributor-journal.action";
import {
    selectContributionChannelProcessor
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.selector";
import {ContributionChannelProcessor} from "@app/shared/models/contribution-channel-processor.model";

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

    draftContributionChannelProcessorByBatchNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(draftContributionChannelProcessorAction),
            switchMap(processor => this.depositService.draftContributionChannelProcessor(processor)
                .pipe(
                    concatMap((success) => [
                        draftContributionChannelProcessorSuccessAction(success),
                        findPagedContributionChannelProcessorsAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Processor has been saved'
                            }
                        })
                    ]),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
        ));

    resolveContributionChannelProcessorByBatchNo$ = createEffect(() =>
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

    validateContributionChannelProcessorByBatchNo$ = createEffect(() =>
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

    generateContributionChannelProcessorByBatchNo$ = createEffect(() =>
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

    scrubContributionChannelProcessorByBatchNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(scrubContributionChannelProcessorAction),
            switchMap(processor => this.depositService.scrubContributionChannelProcessor(processor)
                .pipe(
                    map((success) => scrubContributionChannelProcessorSuccessAction(success)),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
        ));

    flushContributionChannelProcessorByBatchNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(flushContributionChannelProcessorAction),
            switchMap(processor => this.depositService.flushContributionChannelProcessor(processor)
                .pipe(
                    map((success) => flushContributionChannelProcessorSuccessAction(success)),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
        ));
}
