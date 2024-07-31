import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {RegistryService} from '@app/services/registry.service';
import {
    findContributionCodeByCodeAction,
    findContributionCodeByCodeErrorAction,
    findContributionCodeByCodeSuccessAction,
    findPagedContributionCodesAction,
    findPagedContributionCodesErrorAction,
    findPagedContributionCodesSuccessAction,
    lookupContributionCodesAction,
    lookupContributionCodesErrorAction,
    lookupContributionCodesSuccessAction,
    removeContributionCodeAction,
    removeContributionCodeErrorAction,
    removeContributionCodeSuccessAction,
    saveContributionCodeAction,
    saveContributionCodeErrorAction,
    saveContributionCodeSuccessAction,
    updateContributionCodeAction,
    updateContributionCodeErrorAction,
    updateContributionCodeSuccessAction
} from '@app/registry/contribution-codes/store/contribution-code.action';
import {ContributionCode} from '@app/shared/models/contribution-code.model';
import {Router} from "@angular/router";

@Injectable()
export class ContributionCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private registryService: RegistryService) {
    }

    findPagedContributionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedContributionCodesAction),
            switchMap(action => this.registryService.findPagedContributionCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedContributionCodesSuccessAction(result)),
                    catchError(error => of(findPagedContributionCodesErrorAction(error)))
                )
            )
        ));

    findContributionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findContributionCodeByCodeAction),
            switchMap(action => this.registryService.findContributionCodeById(action.id)
                .pipe(
                    map((result) => findContributionCodeByCodeSuccessAction(result)),
                    catchError(error => of(findContributionCodeByCodeErrorAction(error))))),
        ));

    lookupContributionCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupContributionCodesAction),
            switchMap(action => this.registryService.lookupContributionCodes(action.filter)
                .pipe(
                    map((choices) => lookupContributionCodesSuccessAction({choices:choices})),
                    catchError(error => of(lookupContributionCodesErrorAction(error))))),
        ));

    saveContributionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveContributionCodeAction),
            switchMap((contributionCode: ContributionCode) => this.registryService.saveContributionCode(contributionCode)
                .pipe(
                    mergeMap((success) => [
                        saveContributionCodeSuccessAction(success),
                        findPagedContributionCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Contribution code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveContributionCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateContributionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateContributionCodeAction),
            switchMap((contributionCode: ContributionCode) => this.registryService.updateContributionCode(contributionCode)
                .pipe(
                    mergeMap((success) => [
                        updateContributionCodeSuccessAction(success),
                        findPagedContributionCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Contribution code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateContributionCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeContributionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeContributionCodeAction),
            switchMap((contributionCode: ContributionCode) => this.registryService.removeContributionCode(contributionCode)
                .pipe(
                    mergeMap((success) => [
                        removeContributionCodeSuccessAction(success),
                        findPagedContributionCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Contribution code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeContributionCodeErrorAction(err),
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
