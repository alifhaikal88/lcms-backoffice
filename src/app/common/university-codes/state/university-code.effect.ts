import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap, tap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/state/toast.action';
import {CommonService} from '@app/services/common.service';
import {
    findUniversityCodeByCodeAction,
    findUniversityCodeByCodeErrorAction,
    findUniversityCodeByCodeSuccessAction,
    findUniversityCodesAction,
    findUniversityCodesErrorAction,
    findUniversityCodesSuccessAction,
    findPagedUniversityCodesAction,
    findPagedUniversityCodesErrorAction,
    findPagedUniversityCodesSuccessAction,
    removeUniversityCodeAction,
    removeUniversityCodeErrorAction,
    removeUniversityCodeSuccessAction,
    saveUniversityCodeAction,
    saveUniversityCodeErrorAction,
    saveUniversityCodeSuccessAction,
    updateUniversityCodeAction,
    updateUniversityCodeErrorAction,
    updateUniversityCodeSuccessAction
} from '@app/common/university-codes/state/university-code.action';
import {UniversityCode} from '@app/shared/models/university-code.model';
import {Router} from "@angular/router";

@Injectable()
export class UniversityCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private commonService: CommonService) {
    }

    findPagedUniversityCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedUniversityCodesAction),
            switchMap(action => this.commonService.findPagedUniversityCodes(action.filter, action.page)
                .pipe(
                    map((result) => findPagedUniversityCodesSuccessAction(result)),
                    catchError(error => of(findPagedUniversityCodesErrorAction(error)))
                )
            )
        ));

    findUniversityCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findUniversityCodeByCodeAction),
            switchMap(action => this.commonService.findUniversityCodeById(action.id)
                .pipe(
                    map((result) => findUniversityCodeByCodeSuccessAction(result)),
                    catchError(error => of(findUniversityCodeByCodeErrorAction(error))))),
        ));

    findUniversityCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(findUniversityCodesAction),
            switchMap(action => this.commonService.findUniversityCodes(action.filter)
                .pipe(
                    map((universityCodes) => findUniversityCodesSuccessAction({universityCodes})),
                    catchError(error => of(findUniversityCodesErrorAction(error))))),
        ));

    saveUniversityCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveUniversityCodeAction),
            switchMap((universityCode: UniversityCode) => this.commonService.saveUniversityCode(universityCode)
                .pipe(
                    mergeMap((success) => [
                        saveUniversityCodeSuccessAction(success),
                        findPagedUniversityCodesAction({filter: '', page: 1}),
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
            switchMap((universityCode: UniversityCode) => this.commonService.updateUniversityCode(universityCode)
                .pipe(
                    mergeMap((success) => [
                        updateUniversityCodeSuccessAction(success),
                        findPagedUniversityCodesAction({filter: '', page: 1}),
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
            switchMap((universityCode: UniversityCode) => this.commonService.removeUniversityCode(universityCode)
                .pipe(
                    mergeMap((success) => [
                        removeUniversityCodeSuccessAction(success),
                        findPagedUniversityCodesAction({filter: '', page: 1}),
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
