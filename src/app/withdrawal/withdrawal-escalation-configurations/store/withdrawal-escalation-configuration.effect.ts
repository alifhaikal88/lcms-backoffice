import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {
    findPagedWithdrawalEscalationConfigurationsAction,
    findPagedWithdrawalEscalationConfigurationsErrorAction,
    findPagedWithdrawalEscalationConfigurationsSuccessAction,
    findWithdrawalEscalationConfigurationByKeyAction,
    findWithdrawalEscalationConfigurationByKeyErrorAction,
    findWithdrawalEscalationConfigurationByKeySuccessAction,
    findWithdrawalEscalationConfigurationsAction,
    findWithdrawalEscalationConfigurationsErrorAction,
    findWithdrawalEscalationConfigurationsSuccessAction,
    removeWithdrawalEscalationConfigurationAction,
    removeWithdrawalEscalationConfigurationErrorAction,
    removeWithdrawalEscalationConfigurationSuccessAction,
    saveWithdrawalEscalationConfigurationAction,
    saveWithdrawalEscalationConfigurationErrorAction,
    saveWithdrawalEscalationConfigurationSuccessAction,
    updateWithdrawalEscalationConfigurationAction,
    updateWithdrawalEscalationConfigurationErrorAction,
    updateWithdrawalEscalationConfigurationSuccessAction
} from './withdrawal-escalation-configuration.action';
import {WithdrawalEscalationConfiguration} from '@app/shared/models/withdrawal-escalation-configuration.model';
import {Router} from "@angular/router";
import {WithdrawalService} from "@app/services/withdrawal.service";

@Injectable()
export class WithdrawalEscalationConfigurationEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private withdrawalService: WithdrawalService) {
    }

    findPagedWithdrawalEscalationConfiguration$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedWithdrawalEscalationConfigurationsAction),
            switchMap(action => this.withdrawalService.findPagedWithdrawalEscalationConfigurations(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedWithdrawalEscalationConfigurationsSuccessAction(result)),
                    catchError(error => of(findPagedWithdrawalEscalationConfigurationsErrorAction(error)))
                )
            )
        ));

    findWithdrawalEscalationConfigurationByKey$ = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalEscalationConfigurationByKeyAction),
            switchMap(action => this.withdrawalService.findWithdrawalEscalationConfigurationByKey(action.key)
                .pipe(
                    map((result) => findWithdrawalEscalationConfigurationByKeySuccessAction(result)),
                    catchError(error => of(findWithdrawalEscalationConfigurationByKeyErrorAction(error))))),
        ));

    findWithdrawalEscalationConfigurations$ = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalEscalationConfigurationsAction),
            switchMap(action => this.withdrawalService.findWithdrawalEscalationConfigurations(action.filter)
                .pipe(
                    map((configurations) => findWithdrawalEscalationConfigurationsSuccessAction({configurations})),
                    catchError(error => of(findWithdrawalEscalationConfigurationsErrorAction(error))))),
        ));

    saveWithdrawalEscalationConfiguration$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveWithdrawalEscalationConfigurationAction),
            switchMap((configuration: WithdrawalEscalationConfiguration) => this.withdrawalService.saveWithdrawalEscalationConfiguration(configuration)
                .pipe(
                    mergeMap((success) => [
                        saveWithdrawalEscalationConfigurationSuccessAction(success),
                        findPagedWithdrawalEscalationConfigurationsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'WithdrawalEscalationConfiguration has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveWithdrawalEscalationConfigurationErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateWithdrawalEscalationConfiguration$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateWithdrawalEscalationConfigurationAction),
            switchMap((configuration: WithdrawalEscalationConfiguration) => this.withdrawalService.updateWithdrawalEscalationConfiguration(configuration)
                .pipe(
                    mergeMap((success) => [
                        updateWithdrawalEscalationConfigurationSuccessAction(success),
                        findPagedWithdrawalEscalationConfigurationsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'WithdrawalEscalationConfiguration has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateWithdrawalEscalationConfigurationErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeWithdrawalEscalationConfiguration$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeWithdrawalEscalationConfigurationAction),
            switchMap((configuration: WithdrawalEscalationConfiguration) => this.withdrawalService.removeWithdrawalEscalationConfiguration(configuration)
                .pipe(
                    mergeMap((success) => [
                        removeWithdrawalEscalationConfigurationSuccessAction(success),
                        findPagedWithdrawalEscalationConfigurationsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'WithdrawalEscalationConfiguration has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeWithdrawalEscalationConfigurationErrorAction(err),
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
