import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {CommonService} from '@app/services/common.service';
import {
    findPagedStateCodesAction,
    findPagedStateCodesErrorAction,
    findPagedStateCodesSuccessAction,
    findStateCodeByCodeAction,
    findStateCodeByCodeErrorAction,
    findStateCodeByCodeSuccessAction,
    lookupStateCodesAction,
    lookupStateCodesErrorAction,
    lookupStateCodesSuccessAction,
    removeStateCodeAction,
    removeStateCodeErrorAction,
    removeStateCodeSuccessAction,
    saveStateCodeAction,
    saveStateCodeErrorAction,
    saveStateCodeSuccessAction,
    updateStateCodeAction,
    updateStateCodeErrorAction,
    updateStateCodeSuccessAction
} from './state-code.action';
import {StateCode} from '@app/shared/models/state-code.model';
import {Router} from "@angular/router";

@Injectable()
export class StateCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private commonService: CommonService) {
    }

    findPagedStateCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedStateCodesAction),
            switchMap(action => this.commonService.findPagedStateCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedStateCodesSuccessAction(result)),
                    catchError(error => of(findPagedStateCodesErrorAction(error)))
                )
            )
        ));

    findStateCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findStateCodeByCodeAction),
            switchMap(action => this.commonService.findStateCodeByCode(action.id)
                .pipe(
                    map((result) => findStateCodeByCodeSuccessAction(result)),
                    catchError(error => of(findStateCodeByCodeErrorAction(error))))),
        ));

    lookupStateCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupStateCodesAction),
            switchMap(action => this.commonService.lookupStateCodes(action.filter)
                .pipe(
                    map((choice) => lookupStateCodesSuccessAction({choices: choice})),
                    catchError(error => of(lookupStateCodesErrorAction(error))))),
        ));

    saveStateCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveStateCodeAction),
            switchMap((stateCode: StateCode) => this.commonService.saveStateCode(stateCode)
                .pipe(
                    mergeMap((success) => [
                        saveStateCodeSuccessAction(success),
                        findPagedStateCodesAction({filter: '', limit: 100, page: 1}),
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
                        saveStateCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateStateCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateStateCodeAction),
            switchMap((stateCode: StateCode) => this.commonService.updateStateCode(stateCode)
                .pipe(
                    mergeMap((success) => [
                        updateStateCodeSuccessAction(success),
                        findPagedStateCodesAction({filter: '', limit: 100, page: 1}),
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
                        updateStateCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeStateCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeStateCodeAction),
            switchMap((stateCode: StateCode) => this.commonService.removeStateCode(stateCode)
                .pipe(
                    mergeMap((success) => [
                        removeStateCodeSuccessAction(success),
                        findPagedStateCodesAction({filter: '', limit: 100, page: 1}),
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
                        removeStateCodeErrorAction(err),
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
