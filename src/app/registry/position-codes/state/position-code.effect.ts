import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap, tap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/state/toast.action';
import {RegistryService} from '@app/services/registry.service';
import {
    findPositionCodeByCodeAction,
    findPositionCodeByCodeErrorAction,
    findPositionCodeByCodeSuccessAction,
    findPositionCodesAction,
    findPositionCodesErrorAction,
    findPositionCodesSuccessAction,
    findPagedPositionCodesAction,
    findPagedPositionCodesErrorAction,
    findPagedPositionCodesSuccessAction,
    removePositionCodeAction,
    removePositionCodeErrorAction,
    removePositionCodeSuccessAction,
    savePositionCodeAction,
    savePositionCodeErrorAction,
    savePositionCodeSuccessAction,
    updatePositionCodeAction,
    updatePositionCodeErrorAction,
    updatePositionCodeSuccessAction
} from '@app/registry/position-codes/state/position-code.action';
import {PositionCode} from '@app/shared/models/position-code.model';
import {Router} from "@angular/router";

@Injectable()
export class PositionCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private registryService: RegistryService) {
    }

    findPagedPositionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedPositionCodesAction),
            switchMap(action => this.registryService.findPagedPositionCodes(action.filter, action.page)
                .pipe(
                    map((result) => findPagedPositionCodesSuccessAction(result)),
                    catchError(error => of(findPagedPositionCodesErrorAction(error)))
                )
            )
        ));

    findPositionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPositionCodeByCodeAction),
            switchMap(action => this.registryService.findPositionCodeById(action.id)
                .pipe(
                    map((result) => findPositionCodeByCodeSuccessAction(result)),
                    catchError(error => of(findPositionCodeByCodeErrorAction(error))))),
        ));

    findPositionCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPositionCodesAction),
            switchMap(action => this.registryService.findPositionCodes(action.filter)
                .pipe(
                    map((positionCodes) => findPositionCodesSuccessAction({positionCodes})),
                    catchError(error => of(findPositionCodesErrorAction(error))))),
        ));

    savePositionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(savePositionCodeAction),
            switchMap((positionCode: PositionCode) => this.registryService.savePositionCode(positionCode)
                .pipe(
                    mergeMap((success) => [
                        savePositionCodeSuccessAction(success),
                        findPagedPositionCodesAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Position code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        savePositionCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updatePositionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updatePositionCodeAction),
            switchMap((positionCode: PositionCode) => this.registryService.updatePositionCode(positionCode)
                .pipe(
                    mergeMap((success) => [
                        updatePositionCodeSuccessAction(success),
                        findPagedPositionCodesAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Position code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updatePositionCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removePositionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removePositionCodeAction),
            switchMap((positionCode: PositionCode) => this.registryService.removePositionCode(positionCode)
                .pipe(
                    mergeMap((success) => [
                        removePositionCodeSuccessAction(success),
                        findPagedPositionCodesAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Position code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removePositionCodeErrorAction(err),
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
