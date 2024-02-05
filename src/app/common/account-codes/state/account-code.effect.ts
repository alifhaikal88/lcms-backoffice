import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap, tap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/state/toast.action';
import {CommonService} from '@app/services/common.service';
import {
    findAccountCodeByCodeAction,
    findAccountCodeByCodeErrorAction,
    findAccountCodeByCodeSuccessAction,
    findAccountCodesAction,
    findAccountCodesErrorAction,
    findAccountCodesSuccessAction,
    findPagedAccountCodesAction,
    findPagedAccountCodesErrorAction,
    findPagedAccountCodesSuccessAction,
    removeAccountCodeAction,
    removeAccountCodeErrorAction,
    removeAccountCodeSuccessAction,
    saveAccountCodeAction,
    saveAccountCodeErrorAction,
    saveAccountCodeSuccessAction,
    updateAccountCodeAction,
    updateAccountCodeErrorAction,
    updateAccountCodeSuccessAction
} from '@app/common/account-codes/state/account-code.action';
import {AccountCode} from '@app/shared/models/account-code.model';
import {Router} from "@angular/router";

@Injectable()
export class AccountCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private commonService: CommonService) {
    }

    findPagedAccountCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedAccountCodesAction),
            switchMap(action => this.commonService.findPagedAccountCodes(action.filter, action.page)
                .pipe(
                    map((result) => findPagedAccountCodesSuccessAction(result)),
                    catchError(error => of(findPagedAccountCodesErrorAction(error)))
                )
            )
        ));

    findAccountCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAccountCodeByCodeAction),
            switchMap(action => this.commonService.findAccountCodeById(action.id)
                .pipe(
                    map((result) => findAccountCodeByCodeSuccessAction(result)),
                    catchError(error => of(findAccountCodeByCodeErrorAction(error))))),
        ));

    findAccountCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(findAccountCodesAction),
            switchMap(action => this.commonService.findAccountCodes(action.filter)
                .pipe(
                    map((accountCodes) => findAccountCodesSuccessAction({accountCodes})),
                    catchError(error => of(findAccountCodesErrorAction(error))))),
        ));

    saveAccountCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveAccountCodeAction),
            switchMap((accountCode: AccountCode) => this.commonService.saveAccountCode(accountCode)
                .pipe(
                    mergeMap((success) => [
                        saveAccountCodeSuccessAction(success),
                        findPagedAccountCodesAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Account code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveAccountCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateAccountCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateAccountCodeAction),
            switchMap((accountCode: AccountCode) => this.commonService.updateAccountCode(accountCode)
                .pipe(
                    mergeMap((success) => [
                        updateAccountCodeSuccessAction(success),
                        findPagedAccountCodesAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Account code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateAccountCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeAccountCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeAccountCodeAction),
            switchMap((accountCode: AccountCode) => this.commonService.removeAccountCode(accountCode)
                .pipe(
                    mergeMap((success) => [
                        removeAccountCodeSuccessAction(success),
                        findPagedAccountCodesAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Account code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeAccountCodeErrorAction(err),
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
