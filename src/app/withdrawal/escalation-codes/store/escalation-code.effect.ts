import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    findEscalationCodeByCodeAction,
    findEscalationCodeByCodeErrorAction,
    findEscalationCodeByCodeSuccessAction,
    findPagedEscalationCodesAction,
    findPagedEscalationCodesErrorAction,
    findPagedEscalationCodesSuccessAction,
    lookupEscalationCodesAction,
    lookupEscalationCodesErrorAction,
    lookupEscalationCodesSuccessAction,
    removeEscalationCodeAction,
    removeEscalationCodeErrorAction,
    removeEscalationCodeSuccessAction,
    saveEscalationCodeAction,
    saveEscalationCodeErrorAction,
    saveEscalationCodeSuccessAction,
    updateEscalationCodeAction,
    updateEscalationCodeErrorAction,
    updateEscalationCodeSuccessAction
} from '@app/withdrawal/escalation-codes/store/escalation-code.action';
import {EscalationCode} from '@app/shared/models/escalation-code.model';
import {Router} from "@angular/router";

@Injectable()
export class EscalationCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private withdrawalService: WithdrawalService) {
    }

    findPagedEscalationCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedEscalationCodesAction),
            switchMap(action => this.withdrawalService.findPagedEscalationCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedEscalationCodesSuccessAction(result)),
                    catchError(error => of(findPagedEscalationCodesErrorAction(error)))
                )
            )
        ));

    findEscalationCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findEscalationCodeByCodeAction),
            switchMap(action => this.withdrawalService.findEscalationCodeById(action.id)
                .pipe(
                    map((result) => findEscalationCodeByCodeSuccessAction(result)),
                    catchError(error => of(findEscalationCodeByCodeErrorAction(error))))),
        ));

    lookupEscalationCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupEscalationCodesAction),
            switchMap(action => this.withdrawalService.lookupEscalationCodes(action.filter)
                .pipe(
                    map((choices) => lookupEscalationCodesSuccessAction({choices})),
                    catchError(error => of(lookupEscalationCodesErrorAction(error))))),
        ));

    saveEscalationCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveEscalationCodeAction),
            switchMap((escalationCode: EscalationCode) => this.withdrawalService.saveEscalationCode(escalationCode)
                .pipe(
                    mergeMap((success) => [
                        saveEscalationCodeSuccessAction(success),
                        findPagedEscalationCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Escalation code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveEscalationCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateEscalationCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateEscalationCodeAction),
            switchMap((escalationCode: EscalationCode) => this.withdrawalService.updateEscalationCode(escalationCode)
                .pipe(
                    mergeMap((success) => [
                        updateEscalationCodeSuccessAction(success),
                        findPagedEscalationCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Escalation code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateEscalationCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeEscalationCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeEscalationCodeAction),
            switchMap((escalationCode: EscalationCode) => this.withdrawalService.removeEscalationCode(escalationCode)
                .pipe(
                    mergeMap((success) => [
                        removeEscalationCodeSuccessAction(success),
                        findPagedEscalationCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Escalation code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeEscalationCodeErrorAction(err),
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
