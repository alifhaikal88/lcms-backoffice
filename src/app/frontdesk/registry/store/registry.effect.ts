import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {FrontdeskService} from '@app/services/frontdesk.service';
import {Router} from "@angular/router";
import {
    findContributorAccountByUuidAction,
    findContributorAccountByUuidErrorAction,
    findContributorAccountByUuidSuccessAction,
    findContributorByUuidAction,
    findContributorByUuidErrorAction,
    findContributorByUuidSuccessAction,
    findPagedContributorsAction,
    findPagedContributorsErrorAction,
    findPagedContributorsSuccessAction,
    lookupContributionRevisionTrackerByContributionRevisionNoAction,
    lookupContributionRevisionTrackerByContributionRevisionNoErrorAction,
    lookupContributionRevisionTrackerByContributionRevisionNoSuccessAction,
    lookupContributionRevisionTrackersByMilitaryIdAction,
    lookupContributionRevisionTrackersByMilitaryIdErrorAction,
    lookupContributionRevisionTrackersByMilitaryIdSuccessAction
} from "@app/frontdesk/registry/store/registry.action";
import {
    findContributorAccountsAction,
    findContributorAccountsErrorAction,
    findContributorAccountsSuccessAction
} from "@app/registry/contributors/store/contributor.action";
import {toastErrorAction} from "@app/shared/store/toast.action";

@Injectable()
export class RegistryEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private frontdeskService: FrontdeskService) {
    }

    // contributor

    findPagedContributors$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributorsAction),
            switchMap(action => this.frontdeskService.findPagedContributors(action.filter, action.page)
                .pipe(
                    map((result) => findPagedContributorsSuccessAction(result)),
                    catchError(error => of(findPagedContributorsErrorAction(error)))
                )
            ),
        ));

    findContributorByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorByUuidAction),
            switchMap(action => this.frontdeskService.findContributorByUuid(action.uuid)
                .pipe(
                    map((result) => findContributorByUuidSuccessAction(result)),
                    catchError(error => of(findContributorByUuidErrorAction(error))))),
        ));


    findContributorAccounts$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountsAction),
            switchMap(contributor => this.frontdeskService.findContributorAccounts(contributor)
                .pipe(
                    map((accounts) => findContributorAccountsSuccessAction({accounts: accounts})),
                    catchError(error => of(findContributorAccountsErrorAction(error)))
                )
            )
        ));
    // contributor account

    findContributorAccount$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountByUuidAction),
            switchMap(action => this.frontdeskService.findContributorAccountByUuid(action.uuid)
                .pipe(
                    map((result) => findContributorAccountByUuidSuccessAction(result)),
                    catchError(error => of(findContributorAccountByUuidErrorAction(error))))),
        ));


    // tracker

    // contribution revision tracker
    lookupContributionRevisionByContributionRevisionNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupContributionRevisionTrackerByContributionRevisionNoAction),
            switchMap(action => this.frontdeskService.lookupContributionRevisionTrackerByContributionRevisionNo(action.revisionNo)
                .pipe(
                    map(result => lookupContributionRevisionTrackerByContributionRevisionNoSuccessAction(result)),
                    catchError(err => of(
                        lookupContributionRevisionTrackerByContributionRevisionNoErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));


    lookupContributionRevisionByMilitaryId$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupContributionRevisionTrackersByMilitaryIdAction),
            switchMap(action => this.frontdeskService.lookupContributionRevisionTrackersByMilitaryId(action.militaryId)
                .pipe(
                    map(result => lookupContributionRevisionTrackersByMilitaryIdSuccessAction({trackers: result})),
                    catchError(err => of(
                        lookupContributionRevisionTrackersByMilitaryIdErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));
}
