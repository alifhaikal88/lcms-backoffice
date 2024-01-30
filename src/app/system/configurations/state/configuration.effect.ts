import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap, tap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/state/toast.action';
import {SystemService} from '@app/services/system.service';
import {
    findPagedConfigurationsAction,
    findPagedConfigurationsErrorAction,
    findPagedConfigurationsSuccessAction,
    findConfigurationByKeyAction,
    findConfigurationByKeyErrorAction,
    findConfigurationByKeySuccessAction,
    findConfigurationsAction,
    findConfigurationsErrorAction,
    findConfigurationsSuccessAction,
    removeConfigurationAction,
    removeConfigurationErrorAction,
    removeConfigurationSuccessAction,
    saveConfigurationAction,
    saveConfigurationErrorAction,
    saveConfigurationSuccessAction,
    updateConfigurationAction,
    updateConfigurationErrorAction,
    updateConfigurationSuccessAction
} from './configuration.action';
import {Configuration} from '@app/shared/models/configuration.model';
import {Router} from "@angular/router";

@Injectable()
export class ConfigurationEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private systemService: SystemService) {
    }

    findPagedConfiguration$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedConfigurationsAction),
            switchMap(action => this.systemService.findPagedConfigurations(action.filter, action.page)
                .pipe(
                    map((result) => findPagedConfigurationsSuccessAction(result)),
                    catchError(error => of(findPagedConfigurationsErrorAction(error)))
                )
            )
        ));

    findConfigurationByKey$ = createEffect(() =>
        this.action$.pipe(
            ofType(findConfigurationByKeyAction),
            switchMap(action => this.systemService.findConfigurationByKey(action.key)
                .pipe(
                    map((result) => findConfigurationByKeySuccessAction(result)),
                    catchError(error => of(findConfigurationByKeyErrorAction(error))))),
        ));

    findConfigurations$ = createEffect(() =>
        this.action$.pipe(
            ofType(findConfigurationsAction),
            switchMap(action => this.systemService.findConfigurations(action.filter)
                .pipe(
                    map((configurations) => findConfigurationsSuccessAction({configurations})),
                    catchError(error => of(findConfigurationsErrorAction(error))))),
        ));

    saveConfiguration$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveConfigurationAction),
            switchMap((configuration: Configuration) => this.systemService.saveConfiguration(configuration)
                .pipe(
                    mergeMap((success) => [
                        saveConfigurationSuccessAction(success),
                        findPagedConfigurationsAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Configuration has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveConfigurationErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateConfiguration$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateConfigurationAction),
            switchMap((configuration: Configuration) => this.systemService.updateConfiguration(configuration)
                .pipe(
                    mergeMap((success) => [
                        updateConfigurationSuccessAction(success),
                        findPagedConfigurationsAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Configuration has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateConfigurationErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeConfiguration$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeConfigurationAction),
            switchMap((configuration: Configuration) => this.systemService.removeConfiguration(configuration)
                .pipe(
                    mergeMap((success) => [
                        removeConfigurationSuccessAction(success),
                        findPagedConfigurationsAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Configuration has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeConfigurationErrorAction(err),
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
