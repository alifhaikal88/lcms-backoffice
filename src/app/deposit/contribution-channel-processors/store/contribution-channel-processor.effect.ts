import {Injectable} from "@angular/core";
import {act, Actions, createEffect, ofType} from "@ngrx/effects";
import {Router} from "@angular/router";
import {Store} from "@ngrx/store";
import {DepositService} from "@app/services/deposit.service";
import {
    lookupContributorsAction, lookupContributorsErrorAction,
    lookupContributorsSuccessAction
} from "@app/registry/contributors/state/contributor.action";
import {catchError, map, switchMap} from "rxjs/operators";
import {of} from "rxjs";
import {
    findContributionChannelProcessorByBatchNoAction,
    findContributionChannelProcessorByBatchNoSuccessAction,
    findPagedContributionChannelProcessorsAction,
    findPagedContributionChannelProcessorsSuccessAction,
    findRecentContributionChannelProcessorsAction,
    findRecentContributionChannelProcessorsSuccessAction,
    findTodayContributionChannelProcessorsAction,
    findTodayContributionChannelProcessorsSuccessAction,
    flushContributionChannelProcessorAction,
    flushContributionChannelProcessorSuccessAction,
    scrubContributionChannelProcessorAction,
    scrubContributionChannelProcessorSuccessAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";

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

    findContributionChannelProcessorByBatchNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionChannelProcessorByBatchNoAction),
            switchMap(action => this.depositService.findContributionChannelProcessorByBatchNo(action.batchNo)
                .pipe(
                    map((processor) => findContributionChannelProcessorByBatchNoSuccessAction(processor)),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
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
