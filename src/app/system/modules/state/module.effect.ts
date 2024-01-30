import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap, tap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/state/toast.action';
import {CommonService} from '@app/services/common.service';
import {
    findPagedModulesAction,
    findPagedModulesErrorAction,
    findPagedModulesSuccessAction,
    findModuleByCodeAction,
    findModuleByCodeErrorAction,
    findModuleByCodeSuccessAction,
    findModulesAction,
    findModulesErrorAction,
    findModulesSuccessAction,
    removeModuleAction,
    removeModuleErrorAction,
    removeModuleSuccessAction,
    saveModuleAction,
    saveModuleErrorAction,
    saveModuleSuccessAction,
    updateModuleAction,
    updateModuleErrorAction,
    updateModuleSuccessAction
} from './module.action';
import {Module} from '@app/shared/models/module.model';
import {Router} from "@angular/router";
import {SystemService} from "@app/services/system.service";

@Injectable()
export class ModuleEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private systemService: SystemService) {
    }

    findPagedModule$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedModulesAction),
            switchMap(action => this.systemService.findPagedModules(action.filter, action.page)
                .pipe(
                    map((result) => findPagedModulesSuccessAction(result)),
                    catchError(error => of(findPagedModulesErrorAction(error)))
                )
            )
        ));

    findModuleByCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findModuleByCodeAction),
            switchMap(action => this.systemService.findModuleByCode(action.code)
                .pipe(
                    map((result) => findModuleByCodeSuccessAction(result)),
                    catchError(error => of(findModuleByCodeErrorAction(error))))),
        ));

    findModules$ = createEffect(() =>
        this.action$.pipe(
            ofType(findModulesAction),
            switchMap(action => this.systemService.findModules(action.filter)
                .pipe(
                    map((modules) => findModulesSuccessAction({modules})),
                    catchError(error => of(findModulesErrorAction(error))))),
        ));

    // saveModule$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(saveModuleAction),
    //         switchMap((module: Module) => this.systemService.saveModule(module)
    //             .pipe(
    //                 mergeMap((success) => [
    //                     saveModuleSuccessAction(success),
    //                     findPagedModulesAction({filter: '', page: 1}),
    //                     toastSuccessAction({
    //                         payload: {
    //                             life: 2000,
    //                             severity: 'success',
    //                             summary: 'Success',
    //                             detail: 'Module has been saved'
    //                         }
    //                     }),
    //                 ]),
    //                 catchError(err => of(
    //                     saveModuleErrorAction(err),
    //                     toastErrorAction({
    //                         payload: {
    //                             life: 5000,
    //                             severity: 'error',
    //                             summary: 'Fail',
    //                             detail: err.error.message
    //                         }
    //                     })))
    //             ))));

    // updateModule$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(updateModuleAction),
    //         switchMap((module: Module) => this.systemService.updateModule(module)
    //             .pipe(
    //                 mergeMap((success) => [
    //                     updateModuleSuccessAction(success),
    //                     findPagedModulesAction({filter: '', page: 1}),
    //                     toastSuccessAction({
    //                         payload: {
    //                             life: 2000,
    //                             severity: 'success',
    //                             summary: 'Success',
    //                             detail: 'Module has been saved'
    //                         }
    //                     }),
    //                 ]),
    //                 catchError(err => of(
    //                     updateModuleErrorAction(err),
    //                     toastErrorAction({
    //                         payload: {
    //                             life: 5000,
    //                             severity: 'error',
    //                             summary: 'Fail',
    //                             detail: err.error.message
    //                         }
    //                     })))
    //             ))));

    // removeModule$ = createEffect(() =>
    //     this.action$.pipe(
    //         ofType(removeModuleAction),
    //         switchMap((module: Module) => this.systemService.removeModule(module)
    //             .pipe(
    //                 mergeMap((success) => [
    //                     removeModuleSuccessAction(success),
    //                     findPagedModulesAction({filter: '', page: 1}),
    //                     toastSuccessAction({
    //                         payload: {
    //                             life: 2000,
    //                             severity: 'success',
    //                             summary: 'Success',
    //                             detail: 'Module has been removed'
    //                         }
    //                     }),
    //                 ]),
    //                 catchError(err => of(
    //                     removeModuleErrorAction(err),
    //                     toastErrorAction({
    //                         payload: {
    //                             life: 5000,
    //                             severity: 'error',
    //                             summary: 'Fail',
    //                             detail: err.error.message
    //                         }
    //                     })))
    //             ))));
}
