import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {CommonService} from '@app/services/common.service';
import {
    findAccountCodeByCodeAction,
    findAccountCodeByCodeErrorAction,
    findAccountCodeByCodeSuccessAction,
    findPagedAccountCodesAction,
    findPagedAccountCodesErrorAction,
    findPagedAccountCodesSuccessAction,
    lookupAccountCodesAction,
    lookupAccountCodesErrorAction,
    lookupAccountCodesSuccessAction,
    removeAccountCodeAction,
    removeAccountCodeErrorAction,
    removeAccountCodeSuccessAction,
    saveAccountCodeAction,
    saveAccountCodeErrorAction,
    saveAccountCodeSuccessAction,
    updateAccountCodeAction,
    updateAccountCodeErrorAction,
    updateAccountCodeSuccessAction
} from '@app/common/account-codes/store/account-code.action';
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
            switchMap(action => this.commonService.findPagedAccountCodes(
                action.filter,
                action.limit,
                action.page)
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

    lookupAccountCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupAccountCodesAction),
            switchMap(action => this.commonService.lookupAccountCodes(action.filter)
                .pipe(
                    map((choices) => lookupAccountCodesSuccessAction({choices})),
                    catchError(error => of(lookupAccountCodesErrorAction(error))))),
        ));

    saveAccountCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveAccountCodeAction),
            switchMap((accountCode: AccountCode) => this.commonService.saveAccountCode(accountCode)
                .pipe(
                    mergeMap((success) => [
                        saveAccountCodeSuccessAction(success),
                        findPagedAccountCodesAction({filter: '', limit: 100, page: 1}),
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
                        findPagedAccountCodesAction({filter: '', limit: 100, page: 1}),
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
                        findPagedAccountCodesAction({filter: '', limit: 100, page: 1}),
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
