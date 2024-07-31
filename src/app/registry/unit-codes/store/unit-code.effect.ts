import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {RegistryService} from '@app/services/registry.service';
import {
    findPagedUnitCodesAction,
    findPagedUnitCodesErrorAction,
    findPagedUnitCodesSuccessAction,
    findUnitCodeByCodeAction,
    findUnitCodeByCodeErrorAction,
    findUnitCodeByCodeSuccessAction,
    findUnitCodesAction,
    findUnitCodesErrorAction,
    findUnitCodesSuccessAction,
    removeUnitCodeAction,
    removeUnitCodeErrorAction,
    removeUnitCodeSuccessAction,
    saveUnitCodeAction,
    saveUnitCodeErrorAction,
    saveUnitCodeSuccessAction,
    updateUnitCodeAction,
    updateUnitCodeErrorAction,
    updateUnitCodeSuccessAction
} from '@app/registry/unit-codes/store/unit-code.action';
import {UnitCode} from '@app/shared/models/unit-code.model';
import {Router} from "@angular/router";

@Injectable()
export class UnitCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private registryService: RegistryService) {
    }

    findPagedUnitCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedUnitCodesAction),
            switchMap(action => this.registryService.findPagedUnitCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedUnitCodesSuccessAction(result)),
                    catchError(error => of(findPagedUnitCodesErrorAction(error)))
                )
            )
        ));

    findUnitCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findUnitCodeByCodeAction),
            switchMap(action => this.registryService.findUnitCodeById(action.id)
                .pipe(
                    map((result) => findUnitCodeByCodeSuccessAction(result)),
                    catchError(error => of(findUnitCodeByCodeErrorAction(error))))),
        ));

    findUnitCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(findUnitCodesAction),
            switchMap(action => this.registryService.findUnitCodes(action.filter)
                .pipe(
                    map((unitCodes) => findUnitCodesSuccessAction({unitCodes})),
                    catchError(error => of(findUnitCodesErrorAction(error))))),
        ));

    saveUnitCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveUnitCodeAction),
            switchMap((unitCode: UnitCode) => this.registryService.saveUnitCode(unitCode)
                .pipe(
                    mergeMap((success) => [
                        saveUnitCodeSuccessAction(success),
                        findPagedUnitCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Unit code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveUnitCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateUnitCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateUnitCodeAction),
            switchMap((unitCode: UnitCode) => this.registryService.updateUnitCode(unitCode)
                .pipe(
                    mergeMap((success) => [
                        updateUnitCodeSuccessAction(success),
                        findPagedUnitCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Unit code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateUnitCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeUnitCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeUnitCodeAction),
            switchMap((unitCode: UnitCode) => this.registryService.removeUnitCode(unitCode)
                .pipe(
                    mergeMap((success) => [
                        removeUnitCodeSuccessAction(success),
                        findPagedUnitCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Unit code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeUnitCodeErrorAction(err),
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
