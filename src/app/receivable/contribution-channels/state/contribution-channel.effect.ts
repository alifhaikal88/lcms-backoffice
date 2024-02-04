import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import {of} from 'rxjs';
import {ReceivableService} from '@app/services/receivable.service';
import {toastSuccessAction} from '@app/shared/state/toast.action';
import {
    findPagedContributionChannelsAction,
    findPagedContributionChannelsErrorAction,
    findPagedContributionChannelsSuccessAction,
    navigateToContributionChannelAction,
    updateContributionChannelAction,
    updateContributionChannelErrorAction,
    updateContributionChannelSuccessAction
} from '@app/receivable/contribution-channels/state/contribution-channel.action';
import {selectContributionChannel} from '@app/receivable/contribution-channels/state/contribution-channel.selector';
import {TypedAction} from '@ngrx/store/src/models';
import {ContributionChannel} from '@app/shared/models/contribution-channel.model';
import {Router} from '@angular/router';
import {
    findContributionChannelByIdAction,
    findContributionChannelByIdErrorAction,
    findContributionChannelByIdSuccessAction
} from "@app/receivable/contribution-channels/state/contribution-channel.action";

@Injectable()
export class ContributionChannelEffects {

    constructor(private action$: Actions,
                private router: Router,
                private store: Store<any>,
                private receivableService: ReceivableService) {
    }

    findPagedContributionChannels$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributionChannelsAction),
            switchMap(action => this.receivableService.findPagedContributionChannels(action.filter, action.page)
                .pipe(
                    map((result) => findPagedContributionChannelsSuccessAction(result)),
                    catchError(error => of(findPagedContributionChannelsErrorAction(error)))
                )
            ),
        ));

    findContributionChannelById$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionChannelByIdAction),
            switchMap(action => this.receivableService.findContributionChannelById(action.id)
                .pipe(
                    map((result) => findContributionChannelByIdSuccessAction(result)),
                    catchError(error => of(findContributionChannelByIdErrorAction(error))))),
        ));


    updateContributionChannel$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributionChannelAction),
            switchMap(ContributionChannel => this.receivableService.updateContributionChannel(ContributionChannel)
                .pipe(
                    map(success => updateContributionChannelSuccessAction(success)),
                    catchError(error => of(updateContributionChannelErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributionChannel))),
            concatMap(([action, channel]: [TypedAction<any>, ContributionChannel]) => [
                findContributionChannelByIdAction({id: channel.id || 0}), // todo
                toastSuccessAction({
                    payload: {
                        life: 2000,
                        severity: 'success',
                        summary: 'ContributionChannel has been updated',
                    }
                })
            ])
        ));


    navigateToContributionChannel$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToContributionChannelAction),
                tap((action) => setTimeout(() => {
                    this.router.navigate(['/contribution-channel/contribution-channels', action.id])
                        .then(() => {
                            window.location.reload();
                        });
                }, 500))),
        {dispatch: false}
    );
}
