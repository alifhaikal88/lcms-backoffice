import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {RegistryService} from '@app/services/registry.service';
import {
    findDormantCodeByCodeAction,
    findDormantCodeByCodeErrorAction,
    findDormantCodeByCodeSuccessAction,
    findPagedDormantCodesAction,
    findPagedDormantCodesErrorAction,
    findPagedDormantCodesSuccessAction,
    lookupDormantCodesAction,
    lookupDormantCodesErrorAction,
    lookupDormantCodesSuccessAction,
    removeDormantCodeAction,
    removeDormantCodeErrorAction,
    removeDormantCodeSuccessAction,
    saveDormantCodeAction,
    saveDormantCodeErrorAction,
    saveDormantCodeSuccessAction,
    updateDormantCodeAction,
    updateDormantCodeErrorAction,
    updateDormantCodeSuccessAction
} from '@app/registry/dormant-codes/store/dormant-code.action';
import {DormantCode} from '@app/shared/models/dormant-code.model';
import {Router} from "@angular/router";

@Injectable()
export class DormantCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private registryService: RegistryService) {
    }

    findPagedDormantCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedDormantCodesAction),
            switchMap(action => this.registryService.findPagedDormantCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedDormantCodesSuccessAction(result)),
                    catchError(error => of(findPagedDormantCodesErrorAction(error)))
                )
            )
        ));

    findDormantCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDormantCodeByCodeAction),
            switchMap(action => this.registryService.findDormantCodeById(action.id)
                .pipe(
                    map((result) => findDormantCodeByCodeSuccessAction(result)),
                    catchError(error => of(findDormantCodeByCodeErrorAction(error))))),
        ));

    lookupDormantCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupDormantCodesAction),
            switchMap(action => this.registryService.lookupDormantCodes(action.filter)
                .pipe(
                    map((dormantCodes) => lookupDormantCodesSuccessAction({choices: dormantCodes})),
                    catchError(error => of(lookupDormantCodesErrorAction(error))))),
        ));

    saveDormantCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveDormantCodeAction),
            switchMap((dormantCode: DormantCode) => this.registryService.saveDormantCode(dormantCode)
                .pipe(
                    mergeMap((success) => [
                        saveDormantCodeSuccessAction(success),
                        findPagedDormantCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Dormant code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveDormantCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateDormantCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateDormantCodeAction),
            switchMap((dormantCode: DormantCode) => this.registryService.updateDormantCode(dormantCode)
                .pipe(
                    mergeMap((success) => [
                        updateDormantCodeSuccessAction(success),
                        findPagedDormantCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Dormant code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateDormantCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeDormantCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeDormantCodeAction),
            switchMap((dormantCode: DormantCode) => this.registryService.removeDormantCode(dormantCode)
                .pipe(
                    mergeMap((success) => [
                        removeDormantCodeSuccessAction(success),
                        findPagedDormantCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Dormant code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeDormantCodeErrorAction(err),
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
