import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {RegistryService} from '@app/services/registry.service';
import {
    findRevisionCodeByCodeAction,
    findRevisionCodeByCodeErrorAction,
    findRevisionCodeByCodeSuccessAction,
    findPagedRevisionCodesAction,
    findPagedRevisionCodesErrorAction,
    findPagedRevisionCodesSuccessAction,
    lookupRevisionCodesAction,
    lookupRevisionCodesErrorAction,
    lookupRevisionCodesSuccessAction,
    removeRevisionCodeAction,
    removeRevisionCodeErrorAction,
    removeRevisionCodeSuccessAction,
    saveRevisionCodeAction,
    saveRevisionCodeErrorAction,
    saveRevisionCodeSuccessAction,
    updateRevisionCodeAction,
    updateRevisionCodeErrorAction,
    updateRevisionCodeSuccessAction
} from '@app/registry/revision-codes/store/revision-code.action';
import {RevisionCode} from '@app/shared/models/revision-code.model';
import {Router} from "@angular/router";

@Injectable()
export class RevisionCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private registryService: RegistryService) {
    }

    findPagedRevisionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedRevisionCodesAction),
            switchMap(action => this.registryService.findPagedRevisionCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedRevisionCodesSuccessAction(result)),
                    catchError(error => of(findPagedRevisionCodesErrorAction(error)))
                )
            )
        ));

    findRevisionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRevisionCodeByCodeAction),
            switchMap(action => this.registryService.findRevisionCodeById(action.id)
                .pipe(
                    map((result) => findRevisionCodeByCodeSuccessAction(result)),
                    catchError(error => of(findRevisionCodeByCodeErrorAction(error))))),
        ));

    lookupRevisionCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupRevisionCodesAction),
            switchMap(action => this.registryService.lookupRevisionCodes(action.filter)
                .pipe(
                    map((revisionCodes) => lookupRevisionCodesSuccessAction({choices: revisionCodes})),
                    catchError(error => of(lookupRevisionCodesErrorAction(error))))),
        ));

    saveRevisionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveRevisionCodeAction),
            switchMap((revisionCode: RevisionCode) => this.registryService.saveRevisionCode(revisionCode)
                .pipe(
                    mergeMap((success) => [
                        saveRevisionCodeSuccessAction(success),
                        findPagedRevisionCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Dormant code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveRevisionCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateRevisionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateRevisionCodeAction),
            switchMap((revisionCode: RevisionCode) => this.registryService.updateRevisionCode(revisionCode)
                .pipe(
                    mergeMap((success) => [
                        updateRevisionCodeSuccessAction(success),
                        findPagedRevisionCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Dormant code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateRevisionCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeRevisionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeRevisionCodeAction),
            switchMap((revisionCode: RevisionCode) => this.registryService.removeRevisionCode(revisionCode)
                .pipe(
                    mergeMap((success) => [
                        removeRevisionCodeSuccessAction(success),
                        findPagedRevisionCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Dormant code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeRevisionCodeErrorAction(err),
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
