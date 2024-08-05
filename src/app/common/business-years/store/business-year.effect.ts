import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {CommonService} from '@app/services/common.service';
import {
    findBusinessMonthsAction,
    findBusinessMonthsErrorAction,
    findBusinessMonthsSuccessAction,
    findBusinessYearByCodeAction,
    findBusinessYearByCodeErrorAction,
    findBusinessYearByCodeSuccessAction,
    findPagedBusinessYearsAction,
    findPagedBusinessYearsErrorAction,
    findPagedBusinessYearsSuccessAction,
    lookupBusinessYearsAction,
    lookupBusinessYearsErrorAction,
    lookupBusinessYearsSuccessAction,
    removeBusinessYearAction,
    removeBusinessYearErrorAction,
    removeBusinessYearSuccessAction,
    updateBusinessYearAction,
    updateBusinessYearErrorAction,
    updateBusinessYearSuccessAction
} from '@app/common/business-years/store/business-year.action';
import {BusinessYear} from '@app/shared/models/business-year.model';
import {Router} from "@angular/router";

@Injectable()
export class BusinessYearEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private commonService: CommonService) {
    }

    findPagedBusinessYear$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedBusinessYearsAction),
            switchMap(action => this.commonService.findPagedBusinessYears(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedBusinessYearsSuccessAction(result)),
                    catchError(error => of(findPagedBusinessYearsErrorAction(error)))
                )
            )
        ));

    lookupBusinessYears$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupBusinessYearsAction),
            switchMap(action => this.commonService.lookupBusinessYears(action.filter)
                .pipe(
                    map((choices) => lookupBusinessYearsSuccessAction({choices})),
                    catchError(error => of(lookupBusinessYearsErrorAction(error))))),
        ));

    findBusinessYearByCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findBusinessYearByCodeAction),
            switchMap(action => this.commonService.findBusinessYearByCode(action.code)
                .pipe(
                    map((result) => findBusinessYearByCodeSuccessAction(result)),
                    catchError(error => of(findBusinessYearByCodeErrorAction(error))))),
        ));

    updateBusinessYear$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateBusinessYearAction),
            switchMap((businessYear: BusinessYear) => this.commonService.updateBusinessYear(businessYear)
                .pipe(
                    mergeMap((success) => [
                        updateBusinessYearSuccessAction(success),
                        findPagedBusinessYearsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Business year has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateBusinessYearErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeBusinessYear$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeBusinessYearAction),
            switchMap((businessYear: BusinessYear) => this.commonService.removeBusinessYear(businessYear)
                .pipe(
                    mergeMap((success) => [
                        removeBusinessYearSuccessAction(success),
                        findPagedBusinessYearsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Business year has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeBusinessYearErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

// months

    findPagedBusinessMonths$ = createEffect(() =>
        this.action$.pipe(
            ofType(findBusinessMonthsAction),
            switchMap(year => this.commonService.findBusinessMonths(year)
                .pipe(
                    map((months) => findBusinessMonthsSuccessAction({months: months})),
                    catchError(error => of(findBusinessMonthsErrorAction(error)))
                )
            )
        ));
}
