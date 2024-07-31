import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {RegistryService} from '@app/services/registry.service';
import {
    findPagedSectionCodesAction,
    findPagedSectionCodesErrorAction,
    findPagedSectionCodesSuccessAction,
    findSectionCodeByCodeAction,
    findSectionCodeByCodeErrorAction,
    findSectionCodeByCodeSuccessAction,
    findSectionCodesAction,
    findSectionCodesErrorAction,
    findSectionCodesSuccessAction,
    removeSectionCodeAction,
    removeSectionCodeErrorAction,
    removeSectionCodeSuccessAction,
    saveSectionCodeAction,
    saveSectionCodeErrorAction,
    saveSectionCodeSuccessAction,
    updateSectionCodeAction,
    updateSectionCodeErrorAction,
    updateSectionCodeSuccessAction
} from '@app/registry/section-codes/store/section-code.action';
import {SectionCode} from '@app/shared/models/section-code.model';
import {Router} from "@angular/router";

@Injectable()
export class SectionCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private registryService: RegistryService) {
    }

    findPagedSectionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedSectionCodesAction),
            switchMap(action => this.registryService.findPagedSectionCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedSectionCodesSuccessAction(result)),
                    catchError(error => of(findPagedSectionCodesErrorAction(error)))
                )
            )
        ));

    findSectionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findSectionCodeByCodeAction),
            switchMap(action => this.registryService.findSectionCodeById(action.id)
                .pipe(
                    map((result) => findSectionCodeByCodeSuccessAction(result)),
                    catchError(error => of(findSectionCodeByCodeErrorAction(error))))),
        ));

    findSectionCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(findSectionCodesAction),
            switchMap(action => this.registryService.findSectionCodes(action.filter)
                .pipe(
                    map((sectionCodes) => findSectionCodesSuccessAction({sectionCodes})),
                    catchError(error => of(findSectionCodesErrorAction(error))))),
        ));

    saveSectionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveSectionCodeAction),
            switchMap((sectionCode: SectionCode) => this.registryService.saveSectionCode(sectionCode)
                .pipe(
                    mergeMap((success) => [
                        saveSectionCodeSuccessAction(success),
                        findPagedSectionCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Section code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveSectionCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateSectionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateSectionCodeAction),
            switchMap((sectionCode: SectionCode) => this.registryService.updateSectionCode(sectionCode)
                .pipe(
                    mergeMap((success) => [
                        updateSectionCodeSuccessAction(success),
                        findPagedSectionCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Section code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateSectionCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeSectionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeSectionCodeAction),
            switchMap((sectionCode: SectionCode) => this.registryService.removeSectionCode(sectionCode)
                .pipe(
                    mergeMap((success) => [
                        removeSectionCodeSuccessAction(success),
                        findPagedSectionCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Section code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeSectionCodeErrorAction(err),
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
