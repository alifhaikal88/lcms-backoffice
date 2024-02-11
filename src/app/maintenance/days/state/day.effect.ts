import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap, tap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/state/toast.action';
import {MaintenanceService} from '@app/services/maintenance.service';
import {
    findDayByCodeAction,
    findDayByCodeErrorAction,
    findDayByCodeSuccessAction,
    findDaysAction,
    findDaysErrorAction,
    findDaysSuccessAction,
    updateDayAction,
    updateDayErrorAction,
    updateDaySuccessAction
} from './day.action';
import {Day} from '@app/shared/models/day.model';
import {Router} from "@angular/router";

@Injectable()
export class DayEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private maintenanceService: MaintenanceService) {
    }

    findDays$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDaysAction),
            switchMap(action => this.maintenanceService.findDays(action.month, action.year)
                .pipe(
                    map((days) => findDaysSuccessAction({days})),
                    catchError(error => of(findDaysErrorAction(error))))),
        ));

    findDayByCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDayByCodeAction),
            switchMap(action => this.maintenanceService.findDayByCode(action.code)
                .pipe(
                    map((result) => findDayByCodeSuccessAction(result)),
                    catchError(error => of(findDayByCodeErrorAction(error))))),
        ));


    updateDay$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateDayAction),
            switchMap((day: Day) => this.maintenanceService.updateDay(day)
                .pipe(
                    mergeMap((success) => [
                        updateDaySuccessAction(success),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Day has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateDayErrorAction(err),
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
