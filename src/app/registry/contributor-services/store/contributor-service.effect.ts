import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {RegistryService} from '@app/services/registry.service';
import {
    findContributorAccountsAction,
    findContributorAccountsSuccessAction,
    findContributorServiceByUuidAction,
    findContributorServiceByUuidErrorAction,
    findContributorServiceByUuidSuccessAction,
    findPagedContributorServiceAuditsAction, findPagedContributorServiceAuditsErrorAction,
    findPagedContributorServiceAuditsSuccessAction,
    findPagedContributorServicesAction,
    findPagedContributorServicesErrorAction,
    findPagedContributorServicesSuccessAction,
    lookupContributorServicesAction,
    lookupContributorServicesErrorAction,
    lookupContributorServicesSuccessAction,
    reviseContributorServiceBatdAction,
    reviseContributorServiceBatdErrorAction,
    reviseContributorServiceBatdSuccessAction,
    reviseContributorServiceBatfAction,
    reviseContributorServiceBatfErrorAction,
    reviseContributorServiceBatfSuccessAction,
} from '@app/registry/contributor-services/store/contributor-service.action';
import {Router} from "@angular/router";
import {
    findPagedContributorAuditsAction, findPagedContributorAuditsErrorAction,
    findPagedContributorAuditsSuccessAction
} from "@app/registry/contributors/store/contributor.action";

@Injectable()
export class ContributorServiceEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private registryService: RegistryService) {
    }

    findPagedContributorService$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributorServicesAction),
            switchMap(action => this.registryService.findPagedContributorServices(
                action.filter,
                action.serviceStatus,
                action.page)
                .pipe(
                    map((result) => findPagedContributorServicesSuccessAction(result)),
                    catchError(error => of(findPagedContributorServicesErrorAction(error)))
                )
            )
        ));

    lookupContributorService$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupContributorServicesAction),
            switchMap(action => this.registryService.lookupContributorServices(action.filter)
                .pipe(
                    map((choices) => lookupContributorServicesSuccessAction({choices: choices})),
                    catchError(error => of(lookupContributorServicesErrorAction(error))))),
        ));

    findContributorService$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorServiceByUuidAction),
            switchMap(action => this.registryService.findContributorServiceByUuid(action.uuid)
                .pipe(
                    map((result) => findContributorServiceByUuidSuccessAction(result)),
                    catchError(error => of(findContributorServiceByUuidErrorAction(error))))),
        ));

    // contributor account
    findContributorAccounts$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountsAction),
            switchMap(service => this.registryService.findContributorAccountsByService(service)
                .pipe(
                    map((accounts) => findContributorAccountsSuccessAction({accounts: accounts})),
                    catchError(error => of(findContributorAccountsAction(error)))
                )
            )
        ));

    // audit
    findPagedContributorServiceAudits$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributorServiceAuditsAction),
            switchMap(action => this.registryService.findPagedContributorServiceAudits(
                action.fromDate,
                action.toDate,
                action.service,
                action.page)
                .pipe(
                    map((result) => findPagedContributorServiceAuditsSuccessAction(result)),
                    catchError(error => of(findPagedContributorServiceAuditsErrorAction(error))))),
        ));


    // revise batd/batf
    reviseContributorServiceBatd = createEffect(() =>
        this.action$.pipe(
            ofType(reviseContributorServiceBatdAction),
            switchMap(action => this.registryService.reviseContributorServiceBatd(action.service, action.reviser)
                .pipe(
                    map((success) => reviseContributorServiceBatdSuccessAction(success)),
                    catchError(error => of(reviseContributorServiceBatdErrorAction(error)))
                )
            )
        ));
    reviseContributorServiceBatf = createEffect(() =>
        this.action$.pipe(
            ofType(reviseContributorServiceBatfAction),
            switchMap(action => this.registryService.reviseContributorServiceBatf(action.service, action.reviser)
                .pipe(
                    map((success) => reviseContributorServiceBatfSuccessAction(success)),
                    catchError(error => of(reviseContributorServiceBatfErrorAction(error)))
                )
            )
        ));
}
