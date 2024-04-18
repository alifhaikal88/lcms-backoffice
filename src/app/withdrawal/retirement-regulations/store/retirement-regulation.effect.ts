import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {RetirementRegulation} from '@app/shared/models/retirement-regulation.model';
import {Router} from "@angular/router";
import {
    findPagedRetirementRegulationsAction,
    findPagedRetirementRegulationsErrorAction,
    findPagedRetirementRegulationsSuccessAction,
    findRetirementRegulationByCodeAction,
    findRetirementRegulationByCodeErrorAction,
    findRetirementRegulationByCodeSuccessAction,
    lookupRetirementRegulationsAction,
    lookupRetirementRegulationsErrorAction,
    lookupRetirementRegulationsSuccessAction,
    removeRetirementRegulationAction,
    removeRetirementRegulationErrorAction,
    removeRetirementRegulationSuccessAction,
    saveRetirementRegulationAction,
    saveRetirementRegulationErrorAction,
    saveRetirementRegulationSuccessAction,
    updateRetirementRegulationAction,
    updateRetirementRegulationErrorAction,
    updateRetirementRegulationSuccessAction
} from "@app/withdrawal/retirement-regulations/store/retirement-regulation.action";

@Injectable()
export class RetirementRegulationEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private withdrawalService: WithdrawalService) {
    }

    findPagedRetirementRegulation$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedRetirementRegulationsAction),
            switchMap(action => this.withdrawalService.findPagedRetirementRegulations(action.filter, action.page)
                .pipe(
                    map((result) => findPagedRetirementRegulationsSuccessAction(result)),
                    catchError(error => of(findPagedRetirementRegulationsErrorAction(error)))
                )
            )
        ));

    findRetirementRegulation$ = createEffect(() =>
        this.action$.pipe(
            ofType(findRetirementRegulationByCodeAction),
            switchMap(action => this.withdrawalService.findRetirementRegulationById(action.id)
                .pipe(
                    map((result) => findRetirementRegulationByCodeSuccessAction(result)),
                    catchError(error => of(findRetirementRegulationByCodeErrorAction(error))))),
        ));

    lookupRetirementRegulations$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupRetirementRegulationsAction),
            switchMap(action => this.withdrawalService.lookupRetirementRegulations(action.filter)
                .pipe(
                    map((choices) => lookupRetirementRegulationsSuccessAction({choices})),
                    catchError(error => of(lookupRetirementRegulationsErrorAction(error))))),
        ));

    saveRetirementRegulation$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveRetirementRegulationAction),
            switchMap((RetirementRegulation: RetirementRegulation) => this.withdrawalService.saveRetirementRegulation(RetirementRegulation)
                .pipe(
                    mergeMap((success) => [
                        saveRetirementRegulationSuccessAction(success),
                        findPagedRetirementRegulationsAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Eligibility code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveRetirementRegulationErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateRetirementRegulation$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateRetirementRegulationAction),
            switchMap((RetirementRegulation: RetirementRegulation) => this.withdrawalService.updateRetirementRegulation(RetirementRegulation)
                .pipe(
                    mergeMap((success) => [
                        updateRetirementRegulationSuccessAction(success),
                        findPagedRetirementRegulationsAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Eligibility code has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateRetirementRegulationErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeRetirementRegulation$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeRetirementRegulationAction),
            switchMap((RetirementRegulation: RetirementRegulation) => this.withdrawalService.removeRetirementRegulation(RetirementRegulation)
                .pipe(
                    mergeMap((success) => [
                        removeRetirementRegulationSuccessAction(success),
                        findPagedRetirementRegulationsAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Eligibility code has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeRetirementRegulationErrorAction(err),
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
