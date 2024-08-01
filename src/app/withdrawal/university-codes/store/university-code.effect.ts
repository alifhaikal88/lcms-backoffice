import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    findPagedUniversityCodesAction,
    findPagedUniversityCodesErrorAction,
    findPagedUniversityCodesSuccessAction,
    findUniversityCodeByCodeAction,
    findUniversityCodeByCodeErrorAction,
    findUniversityCodeByCodeSuccessAction,
    lookupUniversityCodesAction,
    lookupUniversityCodesErrorAction,
    lookupUniversityCodesSuccessAction,
    removeUniversityCodeAction,
    removeUniversityCodeErrorAction,
    removeUniversityCodeSuccessAction,
    saveUniversityCodeAction,
    saveUniversityCodeErrorAction,
    saveUniversityCodeSuccessAction,
    updateUniversityCodeAction,
    updateUniversityCodeErrorAction,
    updateUniversityCodeSuccessAction
} from '@app/withdrawal/university-codes/store/university-code.action';
import {UniversityCode} from '@app/shared/models/university-code.model';
import {Router} from "@angular/router";

@Injectable()
export class UniversityCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private withdrawalService: WithdrawalService) {
    }

    findPagedUniversityCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedUniversityCodesAction),
            switchMap(action => this.withdrawalService.findPagedUniversityCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedUniversityCodesSuccessAction(result)),
                    catchError(error => of(findPagedUniversityCodesErrorAction(error)))
                )
            )
        ));

    findUniversityCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findUniversityCodeByCodeAction),
            switchMap(action => this.withdrawalService.findUniversityCodeById(action.id)
                .pipe(
                    map((result) => findUniversityCodeByCodeSuccessAction(result)),
                    catchError(error => of(findUniversityCodeByCodeErrorAction(error))))),
        ));

    lookupUniversityCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupUniversityCodesAction),
            switchMap(action => this.withdrawalService.lookupUniversityCodes(action.filter)
                .pipe(
                    map((choices) => lookupUniversityCodesSuccessAction({choices})),
                    catchError(error => of(lookupUniversityCodesErrorAction(error))))),
        ));

    saveUniversityCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveUniversityCodeAction),
            switchMap((universityCode: UniversityCode) => this.withdrawalService.saveUniversityCode(universityCode)
                .pipe(
                    mergeMap((success) => [
                        saveUniversityCodeSuccessAction(success),
                        findPagedUniversityCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'University code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveUniversityCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateUniversityCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateUniversityCodeAction),
            switchMap((universityCode: UniversityCode) => this.withdrawalService.updateUniversityCode(universityCode)
                .pipe(
                    mergeMap((success) => [
                        updateUniversityCodeSuccessAction(success),
                        findPagedUniversityCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'University code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateUniversityCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeUniversityCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeUniversityCodeAction),
            switchMap((universityCode: UniversityCode) => this.withdrawalService.removeUniversityCode(universityCode)
                .pipe(
                    mergeMap((success) => [
                        removeUniversityCodeSuccessAction(success),
                        findPagedUniversityCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'University code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeUniversityCodeErrorAction(err),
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
