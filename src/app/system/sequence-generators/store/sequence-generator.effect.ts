import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {SystemService} from '@app/services/system.service';
import {
    findPagedSequenceGeneratorsAction,
    findPagedSequenceGeneratorsErrorAction,
    findPagedSequenceGeneratorsSuccessAction,
    findSequenceGeneratorByCodeAction,
    findSequenceGeneratorByCodeErrorAction,
    findSequenceGeneratorByCodeSuccessAction,
    findSequenceGeneratorsAction,
    findSequenceGeneratorsErrorAction,
    findSequenceGeneratorsSuccessAction,
    removeSequenceGeneratorAction,
    removeSequenceGeneratorErrorAction,
    removeSequenceGeneratorSuccessAction,
    saveSequenceGeneratorAction,
    saveSequenceGeneratorErrorAction,
    saveSequenceGeneratorSuccessAction,
    updateSequenceGeneratorAction,
    updateSequenceGeneratorErrorAction,
    updateSequenceGeneratorSuccessAction
} from './sequence-generator.action';
import {SequenceGenerator} from '@app/shared/models/sequence-generator.model';
import {Router} from "@angular/router";

@Injectable()
export class SequenceGeneratorEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private systemService: SystemService) {
    }

    findPagedSequenceGenerator$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedSequenceGeneratorsAction),
            switchMap(action => this.systemService.findPagedSequenceGenerators(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedSequenceGeneratorsSuccessAction(result)),
                    catchError(error => of(findPagedSequenceGeneratorsErrorAction(error)))
                )
            )
        ));

    findSequenceGenerator$ = createEffect(() =>
        this.action$.pipe(
            ofType(findSequenceGeneratorByCodeAction),
            switchMap(action => this.systemService.findSequenceGeneratorByCode(action.code)
                .pipe(
                    map((result) => findSequenceGeneratorByCodeSuccessAction(result)),
                    catchError(error => of(findSequenceGeneratorByCodeErrorAction(error))))),
        ));

    findSequenceGenerators$ = createEffect(() =>
        this.action$.pipe(
            ofType(findSequenceGeneratorsAction),
            switchMap(action => this.systemService.findSequenceGenerators(action.filter)
                .pipe(
                    map((sequenceGenerators) => findSequenceGeneratorsSuccessAction({sequenceGenerators})),
                    catchError(error => of(findSequenceGeneratorsErrorAction(error))))),
        ));

    saveSequenceGenerator$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveSequenceGeneratorAction),
            switchMap((sequenceGenerator: SequenceGenerator) => this.systemService.saveSequenceGenerator(sequenceGenerator)
                .pipe(
                    mergeMap((success) => [
                        saveSequenceGeneratorSuccessAction(success),
                        findPagedSequenceGeneratorsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Sequence Generator has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveSequenceGeneratorErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateSequenceGenerator$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateSequenceGeneratorAction),
            switchMap((sequenceGenerator: SequenceGenerator) => this.systemService.updateSequenceGenerator(sequenceGenerator)
                .pipe(
                    mergeMap((success) => [
                        updateSequenceGeneratorSuccessAction(success),
                        findPagedSequenceGeneratorsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Sequence Generator has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateSequenceGeneratorErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeSequenceGenerator$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeSequenceGeneratorAction),
            switchMap((sequenceGenerator: SequenceGenerator) => this.systemService.removeSequenceGenerator(sequenceGenerator)
                .pipe(
                    mergeMap((success) => [
                        removeSequenceGeneratorSuccessAction(success),
                        findPagedSequenceGeneratorsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Sequence Generator has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeSequenceGeneratorErrorAction(err),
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
