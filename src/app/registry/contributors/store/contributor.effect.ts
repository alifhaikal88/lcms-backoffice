import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import {of} from 'rxjs';
import {RegistryService} from '@app/services/registry.service';
import {toastSuccessAction} from '@app/shared/store/toast.action';
import {
    addContributorBeneficiaryAction,
    addContributorBeneficiaryErrorAction,
    addContributorBeneficiarySuccessAction,
    deleteContributorBeneficiaryAction,
    deleteContributorBeneficiaryErrorAction,
    deleteContributorBeneficiarySuccessAction,
    findContributionsAction,
    findContributionsErrorAction,
    findContributionsSuccessAction,
    findContributorAccountsAction,
    findContributorAccountsErrorAction,
    findContributorAccountsSuccessAction,
    findContributorBeneficiariesAction,
    findContributorBeneficiariesErrorAction,
    findContributorBeneficiariesSuccessAction,
    findContributorByIdAction,
    findContributorByIdErrorAction,
    findContributorByIdSuccessAction,
    findContributorByUuidAction,
    findContributorByUuidErrorAction,
    findContributorByUuidSuccessAction,
    findContributorServicesAction,
    findContributorServicesErrorAction,
    findContributorServicesSuccessAction,
    findPagedContributorAuditsAction,
    findPagedContributorAuditsErrorAction,
    findPagedContributorAuditsSuccessAction,
    findPagedContributorsAction,
    findPagedContributorsErrorAction,
    findPagedContributorsSuccessAction,
    lookupContributorsAction,
    lookupContributorsErrorAction,
    lookupContributorsSuccessAction,
    navigateToContributorAction, reviseContributorAction, reviseContributorErrorAction, reviseContributorSuccessAction,
    updateContributorAction,
    updateContributorBeneficiaryAction,
    updateContributorBeneficiaryErrorAction,
    updateContributorBeneficiarySuccessAction,
    updateContributorErrorAction,
    updateContributorSuccessAction
} from '@app/registry/contributors/store/contributor.action';
import {selectContributor} from '@app/registry/contributors/store/contributor.selector';
import {TypedAction} from '@ngrx/store/src/models';
import {Contributor} from '@app/shared/models/contributor.model';
import {Router} from '@angular/router';

@Injectable()
export class ContributorEffects {

    constructor(private action$: Actions,
                private router: Router,
                private store: Store<any>,
                private registryService: RegistryService) {
    }

    findPagedContributors$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributorsAction),
            switchMap(action => this.registryService.findPagedContributors(action.filter, action.militaryService, action.contributorStatus, action.limit, action.page)
                .pipe(
                    map((result) => findPagedContributorsSuccessAction(result)),
                    catchError(error => of(findPagedContributorsErrorAction(error)))
                )
            ),
        ));

    lookupPagedContributors$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupContributorsAction),
            switchMap(action => this.registryService.lookupContributors(action.filter)
                .pipe(
                    map((choices) => lookupContributorsSuccessAction({choices: choices})),
                    catchError(error => of(lookupContributorsErrorAction(error)))
                )
            ),
        ));

    findContributorById$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorByIdAction),
            switchMap(action => this.registryService.findContributorById(action.id)
                .pipe(
                    map((result) => findContributorByIdSuccessAction(result)),
                    catchError(error => of(findContributorByIdErrorAction(error))))),
        ));

    findContributorByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorByUuidAction),
            switchMap(action => this.registryService.findContributorByUuid(action.uuid)
                .pipe(
                    map((result) => findContributorByUuidSuccessAction(result)),
                    catchError(error => of(findContributorByUuidErrorAction(error))))),
        ));

    updateContributor$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorAction),
            switchMap(Contributor => this.registryService.updateContributor(Contributor)
                .pipe(
                    map(success => updateContributorSuccessAction(success)),
                    catchError(error => of(updateContributorErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributor))),
            concatMap(([action, contributor]: [TypedAction<any>, Contributor]) => [
                findContributorByIdAction({id: contributor.id || 0}), // todo
                toastSuccessAction({
                    payload: {
                        life: 2000,
                        severity: 'success',
                        summary: 'Contributor has been updated',
                    }
                })
            ])
        ));

    // accounts

    findContributorAccounts$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorAccountsAction),
            switchMap(contributor => this.registryService.findContributorAccounts(contributor)
                .pipe(
                    map((accounts) => findContributorAccountsSuccessAction({accounts})),
                    catchError(error => of(findContributorAccountsErrorAction(error))))),
        ));

    // services

    findContributorServices$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorServicesAction),
            switchMap(contributor => this.registryService.findContributorServices(contributor)
                .pipe(
                    map((services) => findContributorServicesSuccessAction({services})),
                    catchError(error => of(findContributorServicesErrorAction(error))))),
        ));

    // audits

    findPagedContributorAudits$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributorAuditsAction),
            switchMap(action => this.registryService.findPagedContributorAudits(
                action.fromDate,
                action.toDate,
                action.contributor,
                action.limit,
                action.page)
                .pipe(
                    map((result) => findPagedContributorAuditsSuccessAction(result)),
                    catchError(error => of(findPagedContributorAuditsErrorAction(error))))),
        ));

    // contributions

    findContributions$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionsAction),
            switchMap(contributor => this.registryService.findContributions(contributor)
                .pipe(
                    map((contributions) => findContributionsSuccessAction({contributions: contributions})),
                    catchError(error => of(findContributionsErrorAction(error))))),
        ));

    // beneficiaries

    findContributorBeneficiaries$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributorBeneficiariesAction),
            switchMap(contributor => this.registryService.findContributorBeneficiaries(contributor)
                .pipe(
                    map((result) => findContributorBeneficiariesSuccessAction({beneficiaries: result})),
                    catchError(error => of(findContributorBeneficiariesErrorAction(error))))),
        ));


    addContributorBeneficiary$ = createEffect(() =>
        this.action$.pipe(
            ofType(addContributorBeneficiaryAction),
            switchMap(action => this.registryService.addContributorBeneficiary(action.contributor, action.beneficiary)
                .pipe(
                    map(success => addContributorBeneficiarySuccessAction(success)),
                    catchError(error => of(addContributorBeneficiaryErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributor))),
            concatMap(([action, contributor]: [TypedAction<any>, Contributor]) => [
                findContributorByUuidAction({uuid: contributor.uuid})
            ])
        ));

    updateContributorBeneficiary$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributorBeneficiaryAction),
            switchMap(action => this.registryService.updateContributorBeneficiary(action.contributor, action.beneficiary)
                .pipe(
                    map(success => updateContributorBeneficiarySuccessAction(success)),
                    catchError(error => of(updateContributorBeneficiaryErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributor))),
            concatMap(([action, contributor]: [TypedAction<any>, Contributor]) => [
                findContributorByUuidAction({uuid: contributor.uuid})
            ])
        ));

    deleteContributorBeneficiary$ = createEffect(() =>
        this.action$.pipe(
            ofType(deleteContributorBeneficiaryAction),
            switchMap(action => this.registryService.deleteContributorBeneficiary(action.contributor, action.beneficiary)
                .pipe(
                    map(success => deleteContributorBeneficiarySuccessAction(success)),
                    catchError(error => of(deleteContributorBeneficiaryErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributor))),
            concatMap(([action, contributor]: [TypedAction<any>, Contributor]) => [
                findContributorByUuidAction({uuid: contributor.uuid})
            ])
        ));


    // dummy revise
    reviseContributor$ = createEffect(() =>
        this.action$.pipe(
            ofType(reviseContributorAction),
            switchMap(Contributor => this.registryService.reviseContributor(Contributor)
                .pipe(
                    map(success => reviseContributorSuccessAction(success)),
                    catchError(error => of(reviseContributorErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectContributor))),
            concatMap(([action, contributor]: [TypedAction<any>, Contributor]) => [
                findContributorByUuidAction({uuid: contributor.uuid || ''}), // todo
                toastSuccessAction({
                    payload: {
                        life: 2000,
                        severity: 'success',
                        summary: 'Contributor has been revised',
                    }
                })
            ])
        ));



    // nagivation

    navigateToContributor$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToContributorAction),
                tap((action) => setTimeout(() => {
                    this.router.navigate(['/registry/contributors', action.id])
                        .then(() => {
                            //window.location.reload();
                        });
                }, 500))),
        {dispatch: false}
    );
}
