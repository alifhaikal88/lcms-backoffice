import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {Action, Store} from '@ngrx/store';
import {Observable,of} from 'rxjs';
import {Router} from "@angular/router";
import {SystemService} from "@app/services/system.service";
import {
    findGrantedModulesAction,
    findGrantedModulesErrorAction,
    findGrantedModulesSuccessAction,
    updateGrantedModulesAction,
    updateGrantedModulesErrorAction,
    updateGrantedModulesSuccessAction
} from "@app/system/grant-modules/state/granted-module.action";
import {toastErrorAction, toastSuccessAction} from "@app/shared/state/toast.action";

@Injectable()
export class GrantedModuleEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private systemService: SystemService) {
    }

    findGrantedModules$ = createEffect(() =>
        this.action$.pipe(
            ofType(findGrantedModulesAction),
            switchMap(principal => this.systemService.findGrantedModules(principal)
                .pipe(
                    map((result) => findGrantedModulesSuccessAction({grantedModules: result})),
                    catchError(error => of(findGrantedModulesErrorAction(error)))
                )
            )
        ));


    updateGrantedModules$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateGrantedModulesAction),
            switchMap((action) => this.systemService.updateGrantedModules(action.principal, action.grantedModules)
                .pipe(
                    mergeMap((success) => [
                        updateGrantedModulesSuccessAction(success),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Modules has been updated'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateGrantedModulesErrorAction(err),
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
