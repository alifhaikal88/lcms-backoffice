import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, mergeMap, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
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
import {selectContribution} from "@app/deposit/contributions/state/contribution.selector";
import {TypedAction} from "@ngrx/store/src/models";
import {Contribution} from "@app/shared/models/contribution.model";
import {findContributionByIdAction} from "@app/deposit/contributions/state/contribution.action";
import {selectDay, selectMonth, selectYear} from "@app/maintenance/days/state/day.selector";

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
                        }))
                    ),
                    withLatestFrom(
                        this.store.pipe(select(selectMonth)),
                        this.store.pipe(select(selectYear))),
                    mergeMap(([action, month, year]) =>
                        of(findDaysAction({ month, year }))
                    )
                ))));

}
