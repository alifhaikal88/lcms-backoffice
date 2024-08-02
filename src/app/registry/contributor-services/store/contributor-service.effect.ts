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
    findPagedContributorServiceAuditsAction,
    findPagedContributorServiceAuditsErrorAction,
    findPagedContributorServiceAuditsSuccessAction,
    findPagedContributorServicesAction,
    findPagedContributorServicesErrorAction,
    findPagedContributorServicesSuccessAction,
    lookupContributorServicesAction,
    lookupContributorServicesErrorAction,
    lookupContributorServicesSuccessAction,
    reviseContributorServiceHealthDeclarationAction,
    reviseContributorServiceHealthDeclarationErrorAction,
    reviseContributorServiceHealthDeclarationSuccessAction,
    reviseContributorServiceServiceDeclarationAction,
    reviseContributorServiceServiceDeclarationErrorAction,
    reviseContributorServiceServiceDeclarationSuccessAction,
} from '@app/registry/contributor-services/store/contributor-service.action';
import {Router} from "@angular/router";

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
                action.limit,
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
                action.limit,
                action.page)
                .pipe(
                    map((result) => findPagedContributorServiceAuditsSuccessAction(result)),
                    catchError(error => of(findPagedContributorServiceAuditsErrorAction(error))))),
        ));


    // revise ServiceDeclaration/HealthDeclaration
    reviseContributorServiceServiceDeclaration = createEffect(() =>
        this.action$.pipe(
            ofType(reviseContributorServiceServiceDeclarationAction),
            switchMap(action => this.registryService.reviseContributorServiceServiceDeclaration(action.service, action.reviser)
                .pipe(
                    map((success) => reviseContributorServiceServiceDeclarationSuccessAction(success)),
                    catchError(error => of(reviseContributorServiceServiceDeclarationErrorAction(error)))
                )
            )
        ));
    reviseContributorServiceHealthDeclaration = createEffect(() =>
        this.action$.pipe(
            ofType(reviseContributorServiceHealthDeclarationAction),
            switchMap(action => this.registryService.reviseContributorServiceHealthDeclaration(action.service, action.reviser)
                .pipe(
                    map((success) => reviseContributorServiceHealthDeclarationSuccessAction(success)),
                    catchError(error => of(reviseContributorServiceHealthDeclarationErrorAction(error)))
                )
            )
        ));
}
