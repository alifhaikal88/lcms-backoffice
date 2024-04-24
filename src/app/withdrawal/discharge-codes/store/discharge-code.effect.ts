import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {DischargeCode} from '@app/shared/models/discharge-code.model';
import {Router} from "@angular/router";
import {
    findPagedDischargeCodesAction,
    findPagedDischargeCodesErrorAction,
    findPagedDischargeCodesSuccessAction,
    findDischargeCodeByCodeAction,
    findDischargeCodeByCodeErrorAction,
    findDischargeCodeByCodeSuccessAction,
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
} from "@app/withdrawal/discharge-codes/store/discharge-code.action";

@Injectable()
export class DischargeCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private withdrawalService: WithdrawalService) {
    }

    findPagedDischargeCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedDischargeCodesAction),
            switchMap(action => this.withdrawalService.findPagedDischargeCodes(action.filter, action.page)
                .pipe(
                    map((result) => findPagedDischargeCodesSuccessAction(result)),
                    catchError(error => of(findPagedDischargeCodesErrorAction(error)))
                )
            )
        ));

    findDischargeCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDischargeCodeByCodeAction),
            switchMap(action => this.withdrawalService.findDischargeCodeById(action.id)
                .pipe(
                    map((result) => findDischargeCodeByCodeSuccessAction(result)),
                    catchError(error => of(findDischargeCodeByCodeErrorAction(error))))),
        ));

    lookupDischargeCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupDischargeCodesAction),
            switchMap(action => this.withdrawalService.lookupDischargeCodes(action.filter)
                .pipe(
                    map((choices) => lookupDischargeCodesSuccessAction({choices})),
                    catchError(error => of(lookupDischargeCodesErrorAction(error))))),
        ));

    saveDischargeCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveDischargeCodeAction),
            switchMap((DischargeCode: DischargeCode) => this.withdrawalService.saveDischargeCode(DischargeCode)
                .pipe(
                    mergeMap((success) => [
                        saveDischargeCodeSuccessAction(success),
                        findPagedDischargeCodesAction({filter: '', page: 1}),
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
            switchMap((DischargeCode: DischargeCode) => this.withdrawalService.updateDischargeCode(DischargeCode)
                .pipe(
                    mergeMap((success) => [
                        updateDischargeCodeSuccessAction(success),
                        findPagedDischargeCodesAction({filter: '', page: 1}),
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
            switchMap((DischargeCode: DischargeCode) => this.withdrawalService.removeDischargeCode(DischargeCode)
                .pipe(
                    mergeMap((success) => [
                        removeDischargeCodeSuccessAction(success),
                        findPagedDischargeCodesAction({filter: '', page: 1}),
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
