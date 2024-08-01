import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    findEligibilityCodeByCodeAction,
    findEligibilityCodeByCodeErrorAction,
    findEligibilityCodeByCodeSuccessAction,
    findPagedEligibilityCodesAction,
    findPagedEligibilityCodesErrorAction,
    findPagedEligibilityCodesSuccessAction,
    lookupEligibilityCodesAction,
    lookupEligibilityCodesErrorAction,
    lookupEligibilityCodesSuccessAction,
    removeEligibilityCodeAction,
    removeEligibilityCodeErrorAction,
    removeEligibilityCodeSuccessAction,
    saveEligibilityCodeAction,
    saveEligibilityCodeErrorAction,
    saveEligibilityCodeSuccessAction,
    updateEligibilityCodeAction,
    updateEligibilityCodeErrorAction,
    updateEligibilityCodeSuccessAction
} from '@app/withdrawal/eligibility-codes/store/eligibility-code.action';
import {EligibilityCode} from '@app/shared/models/eligibility-code.model';
import {Router} from "@angular/router";

@Injectable()
export class EligibilityCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private withdrawalService: WithdrawalService) {
    }

    findPagedEligibilityCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedEligibilityCodesAction),
            switchMap(action => this.withdrawalService.findPagedEligibilityCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedEligibilityCodesSuccessAction(result)),
                    catchError(error => of(findPagedEligibilityCodesErrorAction(error)))
                )
            )
        ));

    findEligibilityCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findEligibilityCodeByCodeAction),
            switchMap(action => this.withdrawalService.findEligibilityCodeById(action.id)
                .pipe(
                    map((result) => findEligibilityCodeByCodeSuccessAction(result)),
                    catchError(error => of(findEligibilityCodeByCodeErrorAction(error))))),
        ));

    lookupEligibilityCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupEligibilityCodesAction),
            switchMap(action => this.withdrawalService.lookupEligibilityCodes(action.filter)
                .pipe(
                    map((choices) => lookupEligibilityCodesSuccessAction({choices})),
                    catchError(error => of(lookupEligibilityCodesErrorAction(error))))),
        ));

    saveEligibilityCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveEligibilityCodeAction),
            switchMap((eligibilityCode: EligibilityCode) => this.withdrawalService.saveEligibilityCode(eligibilityCode)
                .pipe(
                    mergeMap((success) => [
                        saveEligibilityCodeSuccessAction(success),
                        findPagedEligibilityCodesAction({filter: '', limit: 100, page: 1}),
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
                        saveEligibilityCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateEligibilityCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateEligibilityCodeAction),
            switchMap((eligibilityCode: EligibilityCode) => this.withdrawalService.updateEligibilityCode(eligibilityCode)
                .pipe(
                    mergeMap((success) => [
                        updateEligibilityCodeSuccessAction(success),
                        findPagedEligibilityCodesAction({filter: '', limit: 100, page: 1}),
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
                        updateEligibilityCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeEligibilityCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeEligibilityCodeAction),
            switchMap((eligibilityCode: EligibilityCode) => this.withdrawalService.removeEligibilityCode(eligibilityCode)
                .pipe(
                    mergeMap((success) => [
                        removeEligibilityCodeSuccessAction(success),
                        findPagedEligibilityCodesAction({filter: '', limit: 100, page: 1}),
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
                        removeEligibilityCodeErrorAction(err),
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
