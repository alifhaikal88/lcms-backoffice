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
    findContributorAccountsAction,
    findContributorAccountsErrorAction,
    findContributorAccountsSuccessAction,
    findContributorByUuidAction,
    findContributorByUuidErrorAction,
    findContributorByUuidSuccessAction,
    findContributorServiceByUuidAction,
    findContributorServiceByUuidErrorAction,
    findContributorServiceByUuidSuccessAction,
    findContributorServicesAction,
    findContributorServicesErrorAction,
    findContributorServicesSuccessAction,
    findPagedContributorsAction,
    findPagedContributorsErrorAction,
    findPagedContributorsSuccessAction,
    lookupContributionRevisionTrackerByRevisionNoAction,
    lookupContributionRevisionTrackerByRevisionNoErrorAction,
    lookupContributionRevisionTrackerByRevisionNoSuccessAction,
    lookupContributionRevisionTrackersByMilitaryIdAction,
    lookupContributionRevisionTrackersByMilitaryIdErrorAction,
    lookupContributionRevisionTrackersByMilitaryIdSuccessAction
} from "@app/frontdesk/registry/store/registry.action";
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
            switchMap(action => this.frontdeskService.findPagedContributors(action.filter, action.limit, action.page)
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


    // contributor service
    findContributorServices$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorServicesAction),
            switchMap(contributor => this.frontdeskService.findContributorServices(contributor)
                .pipe(
                    map((services) => findContributorServicesSuccessAction({services: services})),
                    catchError(error => of(findContributorServicesErrorAction(error)))
                )
            )
        ));

    findContributorService$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorServiceByUuidAction),
            switchMap(action => this.frontdeskService.findContributorServiceByUuid(action.uuid)
                .pipe(
                    map((result) => findContributorServiceByUuidSuccessAction(result)),
                    catchError(error => of(findContributorServiceByUuidErrorAction(error))))),
        ));



    // contributor account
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
    lookupContributionRevisionByRevisionNo$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupContributionRevisionTrackerByRevisionNoAction),
            switchMap(action => this.frontdeskService.lookupContributionRevisionTrackerByRevisionNo(action.revisionNo)
                .pipe(
                    map(result => lookupContributionRevisionTrackerByRevisionNoSuccessAction(result)),
                    catchError(err => of(
                        lookupContributionRevisionTrackerByRevisionNoErrorAction(err),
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
            switchMap(action => this.frontdeskService.lookupContributionRevisionTrackersByMilitaryNo(action.militaryNo)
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
