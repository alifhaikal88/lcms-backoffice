import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {RegistryService} from '@app/services/registry.service';
import {DischargeCode} from '@app/shared/models/discharge-code.model';
import {Router} from "@angular/router";
import {
    findDischargeCodeByCodeAction,
    findDischargeCodeByCodeErrorAction,
    findDischargeCodeByCodeSuccessAction,
    findPagedDischargeCodesAction,
    findPagedDischargeCodesErrorAction,
    findPagedDischargeCodesSuccessAction,
    lookupDischargeCodesAction,
    lookupDischargeCodesErrorAction,
    lookupDischargeCodesSuccessAction,
    removeDischargeCodeAction,
    removeDischargeCodeErrorAction,
    removeDischargeCodeSuccessAction,
    saveDischargeCodeAction,
    saveDischargeCodeErrorAction,
    saveDischargeCodeSuccessAction,
    updateDischargeCodeAction,
    updateDischargeCodeErrorAction,
    updateDischargeCodeSuccessAction
} from "@app/registry/discharge-codes/store/discharge-code.action";

@Injectable()
export class DischargeCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private registryService: RegistryService) {
    }

    findPagedDischargeCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedDischargeCodesAction),
            switchMap(action => this.registryService.findPagedDischargeCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedDischargeCodesSuccessAction(result)),
                    catchError(error => of(findPagedDischargeCodesErrorAction(error)))
                )
            )
        ));

    findDischargeCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDischargeCodeByCodeAction),
            switchMap(action => this.registryService.findDischargeCodeById(action.id)
                .pipe(
                    map((result) => findDischargeCodeByCodeSuccessAction(result)),
                    catchError(error => of(findDischargeCodeByCodeErrorAction(error))))),
        ));

    lookupDischargeCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupDischargeCodesAction),
            switchMap(action => this.registryService.lookupDischargeCodes(action.filter)
                .pipe(
                    map((choices) => lookupDischargeCodesSuccessAction({choices})),
                    catchError(error => of(lookupDischargeCodesErrorAction(error))))),
        ));

    saveDischargeCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveDischargeCodeAction),
            switchMap((DischargeCode: DischargeCode) => this.registryService.saveDischargeCode(DischargeCode)
                .pipe(
                    mergeMap((success) => [
                        saveDischargeCodeSuccessAction(success),
                        findPagedDischargeCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Eligibility code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveDischargeCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateDischargeCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateDischargeCodeAction),
            switchMap((DischargeCode: DischargeCode) => this.registryService.updateDischargeCode(DischargeCode)
                .pipe(
                    mergeMap((success) => [
                        updateDischargeCodeSuccessAction(success),
                        findPagedDischargeCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Eligibility code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateDischargeCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeDischargeCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeDischargeCodeAction),
            switchMap((DischargeCode: DischargeCode) => this.registryService.removeDischargeCode(DischargeCode)
                .pipe(
                    mergeMap((success) => [
                        removeDischargeCodeSuccessAction(success),
                        findPagedDischargeCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Eligibility code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeDischargeCodeErrorAction(err),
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
