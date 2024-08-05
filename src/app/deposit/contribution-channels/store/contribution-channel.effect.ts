import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import {of} from 'rxjs';
import {DepositService} from '@app/services/deposit.service';
import {toastSuccessAction} from '@app/shared/store/toast.action';
import {
    findContributionChannelByIdAction,
    findContributionChannelByIdErrorAction,
    findContributionChannelByIdSuccessAction,
    findPagedContributionChannelsAction,
    findPagedContributionChannelsErrorAction,
    findPagedContributionChannelsSuccessAction,
    lookupContributionChannelsAction,
    lookupContributionChannelsErrorAction,
    lookupContributionChannelsSuccessAction,
    navigateToContributionChannelAction,
    saveContributionChannelAction,
    saveContributionChannelErrorAction,
    saveContributionChannelSuccessAction,
    updateContributionChannelAction,
    updateContributionChannelErrorAction,
    updateContributionChannelSuccessAction
} from '@app/deposit/contribution-channels/store/contribution-channel.action';
import {selectContributionChannel} from '@app/deposit/contribution-channels/store/contribution-channel.selector';
import {TypedAction} from '@ngrx/store/src/models';
import {ContributionChannel} from '@app/shared/models/contribution-channel.model';
import {Router} from '@angular/router';

@Injectable()
export class ContributionChannelEffects {

    constructor(private action$: Actions,
                private router: Router,
                private store: Store<any>,
                private depositService: DepositService) {
    }

    findPagedContributionChannels$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributionChannelsAction),
            switchMap(action => this.depositService.findPagedContributionChannels(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedContributionChannelsSuccessAction(result)),
                    catchError(error => of(findPagedContributionChannelsErrorAction(error)))
                )
            ),
        ));

    lookupContributionChannels$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupContributionChannelsAction),
            switchMap(action => this.depositService.lookupContributionChannels(action.filter)
                .pipe(
                    map((choices) => lookupContributionChannelsSuccessAction({choices: choices})),
                    catchError(error => of(lookupContributionChannelsErrorAction(error)))
                )
            ),
        ));

    findContributionChannelById$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionChannelByIdAction),
            switchMap(action => this.depositService.findContributionChannelById(action.id)
                .pipe(
                    map((result) => findContributionChannelByIdSuccessAction(result)),
                    catchError(error => of(findContributionChannelByIdErrorAction(error))))),
        ));


    saveContributionChannel$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveContributionChannelAction),
            switchMap(ContributionChannel => this.depositService.saveContributionChannel(ContributionChannel)
                .pipe(
                    concatMap(success => [
                        saveContributionChannelSuccessAction(success),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Contribution channel has been saved'
                            }
                        })
                    ]),
                    catchError(error => of(
                        saveContributionChannelErrorAction(error),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'error',
                                summary: 'Error saving Contribution channel',
                                detail: error.error.message,
                            }
                        })

                    ))
                )
            ),
        ));

    updateContributionChannel$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributionChannelAction),
            switchMap(ContributionChannel => this.depositService.updateContributionChannel(ContributionChannel)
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
