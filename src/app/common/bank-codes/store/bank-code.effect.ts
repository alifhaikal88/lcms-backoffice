import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {CommonService} from '@app/services/common.service';
import {
    findBankCodeByCodeAction,
    findBankCodeByCodeErrorAction,
    findBankCodeByCodeSuccessAction,
    findPagedBankCodesAction,
    findPagedBankCodesErrorAction,
    findPagedBankCodesSuccessAction,
    lookupBankCodesAction,
    lookupBankCodesErrorAction,
    lookupBankCodesSuccessAction,
    removeBankCodeAction,
    removeBankCodeErrorAction,
    removeBankCodeSuccessAction,
    saveBankCodeAction,
    saveBankCodeErrorAction,
    saveBankCodeSuccessAction,
    updateBankCodeAction,
    updateBankCodeErrorAction,
    updateBankCodeSuccessAction
} from '@app/common/bank-codes/store/bank-code.action';
import {BankCode} from '@app/shared/models/bank-code.model';
import {Router} from "@angular/router";

@Injectable()
export class BankCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private commonService: CommonService) {
    }

    findPagedBankCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedBankCodesAction),
            switchMap(action => this.commonService.findPagedBankCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedBankCodesSuccessAction(result)),
                    catchError(error => of(findPagedBankCodesErrorAction(error)))
                )
            )
        ));


    lookupBankCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupBankCodesAction),
            switchMap(action => this.commonService.lookupBankCodes(action.filter)
                .pipe(
                    map((choices) => lookupBankCodesSuccessAction({choices: choices})),
                    catchError(error => of(lookupBankCodesErrorAction(error))))),
        ));

    findBankCodeByCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findBankCodeByCodeAction),
            switchMap(action => this.commonService.findBankCodeByCode(action.code)
                .pipe(
                    map((result) => findBankCodeByCodeSuccessAction(result)),
                    catchError(error => of(findBankCodeByCodeErrorAction(error))))),
        ));


    saveBankCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveBankCodeAction),
            switchMap((bankCode: BankCode) => this.commonService.saveBankCode(bankCode)
                .pipe(
                    mergeMap((success) => [
                        saveBankCodeSuccessAction(success),
                        findPagedBankCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Bank code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveBankCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateBankCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateBankCodeAction),
            switchMap((bankCode: BankCode) => this.commonService.updateBankCode(bankCode)
                .pipe(
                    mergeMap((success) => [
                        updateBankCodeSuccessAction(success),
                        findPagedBankCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Bank code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateBankCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeBankCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeBankCodeAction),
            switchMap((bankCode: BankCode) => this.commonService.removeBankCode(bankCode)
                .pipe(
                    mergeMap((success) => [
                        removeBankCodeSuccessAction(success),
                        findPagedBankCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Bank code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeBankCodeErrorAction(err),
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
