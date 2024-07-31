import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {RegistryService} from '@app/services/registry.service';
import {
    findEosCodeByCodeAction,
    findEosCodeByCodeErrorAction,
    findEosCodeByCodeSuccessAction,
    findPagedEosCodesAction,
    findPagedEosCodesErrorAction,
    findPagedEosCodesSuccessAction,
    lookupEosCodesAction,
    lookupEosCodesErrorAction,
    lookupEosCodesSuccessAction,
    removeEosCodeAction,
    removeEosCodeErrorAction,
    removeEosCodeSuccessAction,
    saveEosCodeAction,
    saveEosCodeErrorAction,
    saveEosCodeSuccessAction,
    updateEosCodeAction,
    updateEosCodeErrorAction,
    updateEosCodeSuccessAction
} from '@app/registry/eos-codes/store/eos-code.action';
import {EosCode} from '@app/shared/models/eos-code.model';
import {Router} from "@angular/router";

@Injectable()
export class EosCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private registryService: RegistryService) {
    }

    findPagedEosCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedEosCodesAction),
            switchMap(action => this.registryService.findPagedEosCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedEosCodesSuccessAction(result)),
                    catchError(error => of(findPagedEosCodesErrorAction(error)))
                )
            )
        ));

    findEosCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findEosCodeByCodeAction),
            switchMap(action => this.registryService.findEosCodeById(action.id)
                .pipe(
                    map((result) => findEosCodeByCodeSuccessAction(result)),
                    catchError(error => of(findEosCodeByCodeErrorAction(error))))),
        ));

    lookupEosCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupEosCodesAction),
            switchMap(action => this.registryService.lookupEosCodes(action.filter)
                .pipe(
                    map((choices) => lookupEosCodesSuccessAction({choices})),
                    catchError(error => of(lookupEosCodesErrorAction(error))))),
        ));

    saveEosCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveEosCodeAction),
            switchMap((eosCode: EosCode) => this.registryService.saveEosCode(eosCode)
                .pipe(
                    mergeMap((success) => [
                        saveEosCodeSuccessAction(success),
                        findPagedEosCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Eos code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveEosCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateEosCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateEosCodeAction),
            switchMap((eosCode: EosCode) => this.registryService.updateEosCode(eosCode)
                .pipe(
                    mergeMap((success) => [
                        updateEosCodeSuccessAction(success),
                        findPagedEosCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Eos code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateEosCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeEosCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeEosCodeAction),
            switchMap((eosCode: EosCode) => this.registryService.removeEosCode(eosCode)
                .pipe(
                    mergeMap((success) => [
                        removeEosCodeSuccessAction(success),
                        findPagedEosCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Eos code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeEosCodeErrorAction(err),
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
