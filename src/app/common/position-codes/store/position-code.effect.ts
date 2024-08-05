import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {CommonService} from '@app/services/common.service';
import {
    findPagedPositionCodesAction,
    findPagedPositionCodesErrorAction,
    findPagedPositionCodesSuccessAction,
    findPositionCodeByCodeAction,
    findPositionCodeByCodeErrorAction,
    findPositionCodeByCodeSuccessAction,
    lookupPositionCodesAction,
    lookupPositionCodesErrorAction,
    lookupPositionCodesSuccessAction,
    removePositionCodeAction,
    removePositionCodeErrorAction,
    removePositionCodeSuccessAction,
    savePositionCodeAction,
    savePositionCodeErrorAction,
    savePositionCodeSuccessAction,
    updatePositionCodeAction,
    updatePositionCodeErrorAction,
    updatePositionCodeSuccessAction
} from './position-code.action';
import {PositionCode} from '@app/shared/models/position-code.model';
import {Router} from "@angular/router";

@Injectable()
export class PositionCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private commonService: CommonService) {
    }

    findPagedPositionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedPositionCodesAction),
            switchMap(action => this.commonService.findPagedPositionCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedPositionCodesSuccessAction(result)),
                    catchError(error => of(findPagedPositionCodesErrorAction(error)))
                )
            )
        ));

    findPositionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPositionCodeByCodeAction),
            switchMap(action => this.commonService.findPositionCodeByCode(action.id)
                .pipe(
                    map((result) => findPositionCodeByCodeSuccessAction(result)),
                    catchError(error => of(findPositionCodeByCodeErrorAction(error))))),
        ));

    lookupPositionCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupPositionCodesAction),
            switchMap(action => this.commonService.lookupPositionCodes(action.filter)
                .pipe(
                    map((choice) => lookupPositionCodesSuccessAction({choices: choice})),
                    catchError(error => of(lookupPositionCodesErrorAction(error))))),
        ));

    savePositionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(savePositionCodeAction),
            switchMap((positionCode: PositionCode) => this.commonService.savePositionCode(positionCode)
                .pipe(
                    mergeMap((success) => [
                        savePositionCodeSuccessAction(success),
                        findPagedPositionCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'State code has been saved'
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
            switchMap((positionCode: PositionCode) => this.commonService.updatePositionCode(positionCode)
                .pipe(
                    mergeMap((success) => [
                        updatePositionCodeSuccessAction(success),
                        findPagedPositionCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'State code has been saved'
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
            switchMap((positionCode: PositionCode) => this.commonService.removePositionCode(positionCode)
                .pipe(
                    mergeMap((success) => [
                        removePositionCodeSuccessAction(success),
                        findPagedPositionCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'State code has been removed'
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
