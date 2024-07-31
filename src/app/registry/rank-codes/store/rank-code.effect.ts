import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {RegistryService} from '@app/services/registry.service';
import {
    findPagedRankCodesAction,
    findPagedRankCodesErrorAction,
    findPagedRankCodesSuccessAction,
    findRankCodeByCodeAction,
    findRankCodeByCodeErrorAction,
    findRankCodeByCodeSuccessAction,
    findRankCodesAction,
    findRankCodesErrorAction,
    findRankCodesSuccessAction,
    removeRankCodeAction,
    removeRankCodeErrorAction,
    removeRankCodeSuccessAction,
    saveRankCodeAction,
    saveRankCodeErrorAction,
    saveRankCodeSuccessAction,
    updateRankCodeAction,
    updateRankCodeErrorAction,
    updateRankCodeSuccessAction
} from '@app/registry/rank-codes/store/rank-code.action';
import {RankCode} from '@app/shared/models/rank-code.model';
import {Router} from "@angular/router";

@Injectable()
export class RankCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private registryService: RegistryService) {
    }

    findPagedRankCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedRankCodesAction),
            switchMap(action => this.registryService.findPagedRankCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedRankCodesSuccessAction(result)),
                    catchError(error => of(findPagedRankCodesErrorAction(error)))
                )
            )
        ));

    findRankCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRankCodeByCodeAction),
            switchMap(action => this.registryService.findRankCodeById(action.id)
                .pipe(
                    map((result) => findRankCodeByCodeSuccessAction(result)),
                    catchError(error => of(findRankCodeByCodeErrorAction(error))))),
        ));

    findRankCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRankCodesAction),
            switchMap(action => this.registryService.findRankCodes(action.filter)
                .pipe(
                    map((rankCodes) => findRankCodesSuccessAction({rankCodes})),
                    catchError(error => of(findRankCodesErrorAction(error))))),
        ));

    saveRankCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveRankCodeAction),
            switchMap((rankCode: RankCode) => this.registryService.saveRankCode(rankCode)
                .pipe(
                    mergeMap((success) => [
                        saveRankCodeSuccessAction(success),
                        findPagedRankCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Rank code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveRankCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateRankCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateRankCodeAction),
            switchMap((rankCode: RankCode) => this.registryService.updateRankCode(rankCode)
                .pipe(
                    mergeMap((success) => [
                        updateRankCodeSuccessAction(success),
                        findPagedRankCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Rank code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateRankCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeRankCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeRankCodeAction),
            switchMap((rankCode: RankCode) => this.registryService.removeRankCode(rankCode)
                .pipe(
                    mergeMap((success) => [
                        removeRankCodeSuccessAction(success),
                        findPagedRankCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Rank code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeRankCodeErrorAction(err),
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
