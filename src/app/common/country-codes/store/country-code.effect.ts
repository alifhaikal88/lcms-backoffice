import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {CommonService} from '@app/services/common.service';
import {
    findCountryCodeByCodeAction,
    findCountryCodeByCodeErrorAction,
    findCountryCodeByCodeSuccessAction,
    findCountryCodesAction,
    findCountryCodesErrorAction,
    findCountryCodesSuccessAction,
    findPagedCountryCodesAction,
    findPagedCountryCodesErrorAction,
    findPagedCountryCodesSuccessAction,
    removeCountryCodeAction,
    removeCountryCodeErrorAction,
    removeCountryCodeSuccessAction,
    saveCountryCodeAction,
    saveCountryCodeErrorAction,
    saveCountryCodeSuccessAction,
    updateCountryCodeAction,
    updateCountryCodeErrorAction,
    updateCountryCodeSuccessAction
} from '@app/common/country-codes/store/country-code.action';
import {CountryCode} from '@app/shared/models/country-code.model';
import {Router} from "@angular/router";

@Injectable()
export class CountryCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private commonService: CommonService) {
    }

    findPagedCountryCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedCountryCodesAction),
            switchMap(action => this.commonService.findPagedCountryCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedCountryCodesSuccessAction(result)),
                    catchError(error => of(findPagedCountryCodesErrorAction(error)))
                )
            )
        ));

    findCountryCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findCountryCodeByCodeAction),
            switchMap(action => this.commonService.findCountryCodeById(action.id)
                .pipe(
                    map((result) => findCountryCodeByCodeSuccessAction(result)),
                    catchError(error => of(findCountryCodeByCodeErrorAction(error))))),
        ));

    findCountryCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(findCountryCodesAction),
            switchMap(action => this.commonService.findCountryCodes(action.filter)
                .pipe(
                    map((countryCodes) => findCountryCodesSuccessAction({countryCodes})),
                    catchError(error => of(findCountryCodesErrorAction(error))))),
        ));

    saveCountryCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveCountryCodeAction),
            switchMap((countryCode: CountryCode) => this.commonService.saveCountryCode(countryCode)
                .pipe(
                    mergeMap((success) => [
                        saveCountryCodeSuccessAction(success),
                        findPagedCountryCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Country code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveCountryCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateCountryCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateCountryCodeAction),
            switchMap((countryCode: CountryCode) => this.commonService.updateCountryCode(countryCode)
                .pipe(
                    mergeMap((success) => [
                        updateCountryCodeSuccessAction(success),
                        findPagedCountryCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Country code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateCountryCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeCountryCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeCountryCodeAction),
            switchMap((countryCode: CountryCode) => this.commonService.removeCountryCode(countryCode)
                .pipe(
                    mergeMap((success) => [
                        removeCountryCodeSuccessAction(success),
                        findPagedCountryCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Country code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeCountryCodeErrorAction(err),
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
