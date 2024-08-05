import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {CommonService} from '@app/services/common.service';
import {
    findBusinessMonthByCodeAction,
    findBusinessMonthByCodeErrorAction,
    findBusinessMonthByCodeSuccessAction,
    findPagedBusinessMonthsAction,
    findPagedBusinessMonthsErrorAction,
    findPagedBusinessMonthsSuccessAction,
    lookupBusinessMonthsAction,
    lookupBusinessMonthsErrorAction,
    lookupBusinessMonthsSuccessAction,
    removeBusinessMonthAction,
    removeBusinessMonthErrorAction,
    removeBusinessMonthSuccessAction,
    updateBusinessMonthAction,
    updateBusinessMonthErrorAction,
    updateBusinessMonthSuccessAction
} from '@app/common/business-months/store/business-month.action';
import {BusinessMonth} from '@app/shared/models/business-month.model';
import {Router} from "@angular/router";

@Injectable()
export class BusinessMonthEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private commonService: CommonService) {
    }

    findPagedBusinessMonth$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedBusinessMonthsAction),
            switchMap(action => this.commonService.findPagedBusinessMonths(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedBusinessMonthsSuccessAction(result)),
                    catchError(error => of(findPagedBusinessMonthsErrorAction(error)))
                )
            )
        ));

    lookupBusinessMonths$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupBusinessMonthsAction),
            switchMap(action => this.commonService.lookupBusinessMonths(action.filter)
                .pipe(
                    map((choices) => lookupBusinessMonthsSuccessAction({choices})),
                    catchError(error => of(lookupBusinessMonthsErrorAction(error))))),
        ));

    findBusinessMonthByCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findBusinessMonthByCodeAction),
            switchMap(action => this.commonService.findBusinessMonthByCode(action.code)
                .pipe(
                    map((result) => findBusinessMonthByCodeSuccessAction(result)),
                    catchError(error => of(findBusinessMonthByCodeErrorAction(error))))),
        ));

    updateBusinessMonth$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateBusinessMonthAction),
            switchMap((businessMonth: BusinessMonth) => this.commonService.updateBusinessMonth(businessMonth)
                .pipe(
                    mergeMap((success) => [
                        updateBusinessMonthSuccessAction(success),
                        findPagedBusinessMonthsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Business month has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateBusinessMonthErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeBusinessMonth$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeBusinessMonthAction),
            switchMap((businessMonth: BusinessMonth) => this.commonService.removeBusinessMonth(businessMonth)
                .pipe(
                    mergeMap((success) => [
                        removeBusinessMonthSuccessAction(success),
                        findPagedBusinessMonthsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Business month has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeBusinessMonthErrorAction(err),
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
