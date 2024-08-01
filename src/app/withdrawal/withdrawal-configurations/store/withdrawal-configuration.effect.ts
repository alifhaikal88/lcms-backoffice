import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {
    findPagedWithdrawalConfigurationsAction,
    findPagedWithdrawalConfigurationsErrorAction,
    findPagedWithdrawalConfigurationsSuccessAction,
    findWithdrawalConfigurationByKeyAction,
    findWithdrawalConfigurationByKeyErrorAction,
    findWithdrawalConfigurationByKeySuccessAction,
    findWithdrawalConfigurationsAction,
    findWithdrawalConfigurationsErrorAction,
    findWithdrawalConfigurationsSuccessAction,
    removeWithdrawalConfigurationAction,
    removeWithdrawalConfigurationErrorAction,
    removeWithdrawalConfigurationSuccessAction,
    saveWithdrawalConfigurationAction,
    saveWithdrawalConfigurationErrorAction,
    saveWithdrawalConfigurationSuccessAction,
    updateWithdrawalConfigurationAction,
    updateWithdrawalConfigurationErrorAction,
    updateWithdrawalConfigurationSuccessAction
} from './withdrawal-configuration.action';
import {WithdrawalConfiguration} from '@app/shared/models/withdrawal-configuration.model';
import {Router} from "@angular/router";
import {WithdrawalService} from "@app/services/withdrawal.service";

@Injectable()
export class WithdrawalConfigurationEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private withdrawalService: WithdrawalService) {
    }

    findPagedWithdrawalConfiguration$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedWithdrawalConfigurationsAction),
            switchMap(action => this.withdrawalService.findPagedWithdrawalConfigurations(
                action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedWithdrawalConfigurationsSuccessAction(result)),
                    catchError(error => of(findPagedWithdrawalConfigurationsErrorAction(error)))
                )
            )
        ));

    findWithdrawalConfigurationByKey$ = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalConfigurationByKeyAction),
            switchMap(action => this.withdrawalService.findWithdrawalConfigurationByKey(action.key)
                .pipe(
                    map((result) => findWithdrawalConfigurationByKeySuccessAction(result)),
                    catchError(error => of(findWithdrawalConfigurationByKeyErrorAction(error))))),
        ));

    findWithdrawalConfigurations$ = createEffect(() =>
        this.action$.pipe(
            ofType(findWithdrawalConfigurationsAction),
            switchMap(action => this.withdrawalService.findWithdrawalConfigurations(action.filter)
                .pipe(
                    map((configurations) => findWithdrawalConfigurationsSuccessAction({configurations})),
                    catchError(error => of(findWithdrawalConfigurationsErrorAction(error))))),
        ));

    saveWithdrawalConfiguration$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveWithdrawalConfigurationAction),
            switchMap((configuration: WithdrawalConfiguration) => this.withdrawalService.saveWithdrawalConfiguration(configuration)
                .pipe(
                    mergeMap((success) => [
                        saveWithdrawalConfigurationSuccessAction(success),
                        findPagedWithdrawalConfigurationsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'WithdrawalConfiguration has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveWithdrawalConfigurationErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateWithdrawalConfiguration$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateWithdrawalConfigurationAction),
            switchMap((configuration: WithdrawalConfiguration) => this.withdrawalService.updateWithdrawalConfiguration(configuration)
                .pipe(
                    mergeMap((success) => [
                        updateWithdrawalConfigurationSuccessAction(success),
                        findPagedWithdrawalConfigurationsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'WithdrawalConfiguration has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateWithdrawalConfigurationErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeWithdrawalConfiguration$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeWithdrawalConfigurationAction),
            switchMap((configuration: WithdrawalConfiguration) => this.withdrawalService.removeWithdrawalConfiguration(configuration)
                .pipe(
                    mergeMap((success) => [
                        removeWithdrawalConfigurationSuccessAction(success),
                        findPagedWithdrawalConfigurationsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'WithdrawalConfiguration has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeWithdrawalConfigurationErrorAction(err),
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
