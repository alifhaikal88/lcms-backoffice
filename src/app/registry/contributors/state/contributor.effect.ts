import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import {of} from 'rxjs';
import {RegistryService} from '@app/services/registry.service';
import {toastSuccessAction} from '@app/shared/state/toast.action';
import {
    findContributorByUuidAction,
    findContributorByUuidErrorAction,
    findContributorByUuidSuccessAction,
    findPagedContributorsAction,
    findPagedContributorsErrorAction,
    findPagedContributorsSuccessAction,
    lookupContributorsAction,
    lookupContributorsErrorAction,
    lookupContributorsSuccessAction,
    navigateToContributorAction,
    updateContributorAction,
    updateContributorErrorAction,
    updateContributorSuccessAction
} from '@app/registry/contributors/state/contributor.action';
import {selectContributor} from '@app/registry/contributors/state/contributor.selector';
import {TypedAction} from '@ngrx/store/src/models';
import {Contributor} from '@app/shared/models/contributor.model';
import {Router} from '@angular/router';
import {
    findContributorByIdAction,
    findContributorByIdErrorAction,
    findContributorByIdSuccessAction
} from "@app/registry/contributors/state/contributor.action";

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
            switchMap(action => this.registryService.findPagedContributors(action.filter, action.page)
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


    navigateToContributor$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToContributorAction),
                tap((action) => setTimeout(() => {
                    this.router.navigate(['/contributor/contributors', action.id])
                        .then(() => {
                            window.location.reload();
                        });
                }, 500))),
        {dispatch: false}
    );
}
