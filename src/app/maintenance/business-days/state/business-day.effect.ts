import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, mergeMap, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/state/toast.action';
import {MaintenanceService} from '@app/services/maintenance.service';
import {
    findBusinessDayByUuidAction,
    findBusinessDayByUuidErrorAction, findBusinessDayByUuidSuccessAction,
    findBusinessDaysAction,
    findBusinessDaysErrorAction,
    findBusinessDaysSuccessAction,
    updateBusinessDayAction,
    updateBusinessDayErrorAction,
    updateBusinessDaySuccessAction
} from './business-day.action';
import {Router} from "@angular/router";
import {selectContribution} from "@app/deposit/contributions/state/contribution.selector";
import {TypedAction} from "@ngrx/store/src/models";
import {Contribution} from "@app/shared/models/contribution.model";
import {findContributionByIdAction} from "@app/deposit/contributions/state/contribution.action";
import {selectDay, selectMonth, selectYear} from "@app/maintenance/business-days/state/business-day.selector";
import {BusinessDay} from "@app/shared/models/business-day.model";

@Injectable()
export class DayEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private maintenanceService: MaintenanceService) {
    }

    findBusinessDays$ = createEffect(() =>
        this.action$.pipe(
            ofType(findBusinessDaysAction),
            switchMap(action => this.maintenanceService.findBusinessDays(action.month, action.year)
                .pipe(
                    map((days) => findBusinessDaysSuccessAction({days})),
                    catchError(error => of(findBusinessDaysErrorAction(error))))),
        ));

    findBusinessDayByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findBusinessDayByUuidAction),
            switchMap(action => this.maintenanceService.findBusinessDayByUuid(action.uuid)
                .pipe(
                    map((result) => findBusinessDayByUuidSuccessAction(result)),
                    catchError(error => of(findBusinessDayByUuidErrorAction(error))))),
        ));


    updateBusinessDay$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateBusinessDayAction),
            switchMap((day: BusinessDay) => this.maintenanceService.updateBusinessDay(day)
                .pipe(
                    mergeMap((success) => [
                        updateBusinessDaySuccessAction(success),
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
                        updateBusinessDayErrorAction(err),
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
                        of(findBusinessDaysAction({month, year}))
                    )
                ))));

}
