import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {RegistryService} from '@app/services/registry.service';
import {
    findInstructionCodeByCodeAction,
    findInstructionCodeByCodeErrorAction,
    findInstructionCodeByCodeSuccessAction,
    findPagedInstructionCodesAction,
    findPagedInstructionCodesErrorAction,
    findPagedInstructionCodesSuccessAction,
    lookupInstructionCodesAction,
    lookupInstructionCodesErrorAction,
    lookupInstructionCodesSuccessAction,
    removeInstructionCodeAction,
    removeInstructionCodeErrorAction,
    removeInstructionCodeSuccessAction,
    saveInstructionCodeAction,
    saveInstructionCodeErrorAction,
    saveInstructionCodeSuccessAction,
    updateInstructionCodeAction,
    updateInstructionCodeErrorAction,
    updateInstructionCodeSuccessAction
} from '@app/registry/instruction-codes/store/instruction-code.action';
import {InstructionCode} from '@app/shared/models/instruction-code.model';
import {Router} from "@angular/router";

@Injectable()
export class InstructionCodeEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private registryService: RegistryService) {
    }

    findPagedInstructionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedInstructionCodesAction),
            switchMap(action => this.registryService.findPagedInstructionCodes(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedInstructionCodesSuccessAction(result)),
                    catchError(error => of(findPagedInstructionCodesErrorAction(error)))
                )
            )
        ));

    findInstructionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findInstructionCodeByCodeAction),
            switchMap(action => this.registryService.findInstructionCodeById(action.id)
                .pipe(
                    map((result) => findInstructionCodeByCodeSuccessAction(result)),
                    catchError(error => of(findInstructionCodeByCodeErrorAction(error))))),
        ));

    lookupInstructionCodes$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupInstructionCodesAction),
            switchMap(action => this.registryService.lookupInstructionCodes(action.filter)
                .pipe(
                    map((instructionCodes) => lookupInstructionCodesSuccessAction({instructionCodes})),
                    catchError(error => of(lookupInstructionCodesErrorAction(error))))),
        ));

    saveInstructionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveInstructionCodeAction),
            switchMap((instructionCode: InstructionCode) => this.registryService.saveInstructionCode(instructionCode)
                .pipe(
                    mergeMap((success) => [
                        saveInstructionCodeSuccessAction(success),
                        findPagedInstructionCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Instruction code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveInstructionCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateInstructionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateInstructionCodeAction),
            switchMap((instructionCode: InstructionCode) => this.registryService.updateInstructionCode(instructionCode)
                .pipe(
                    mergeMap((success) => [
                        updateInstructionCodeSuccessAction(success),
                        findPagedInstructionCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Instruction code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateInstructionCodeErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeInstructionCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeInstructionCodeAction),
            switchMap((instructionCode: InstructionCode) => this.registryService.removeInstructionCode(instructionCode)
                .pipe(
                    mergeMap((success) => [
                        removeInstructionCodeSuccessAction(success),
                        findPagedInstructionCodesAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Instruction code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeInstructionCodeErrorAction(err),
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
