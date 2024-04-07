import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {CommonService} from '@app/services/common.service';
import {
    findPagedDashboardPagesAction,
    findPagedDashboardPagesErrorAction,
    findPagedDashboardPagesSuccessAction,
    findDashboardPageByCodeAction,
    findDashboardPageByCodeErrorAction,
    findDashboardPageByCodeSuccessAction,
    lookupDashboardPagesAction,
    lookupDashboardPagesErrorAction,
    lookupDashboardPagesSuccessAction,
    removeDashboardPageAction,
    removeDashboardPageErrorAction,
    removeDashboardPageSuccessAction,
    saveDashboardPageAction,
    saveDashboardPageErrorAction,
    saveDashboardPageSuccessAction,
    updateDashboardPageAction,
    updateDashboardPageErrorAction,
    updateDashboardPageSuccessAction
} from './dashboard-page.action';
import {DashboardPage} from '@app/shared/models/dashboard-page.model';
import {Router} from "@angular/router";
import {DashboardService} from "@app/services/dashboard.service";

@Injectable()
export class DashboardPageEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private dashboardService: DashboardService) {
    }

    findPagedDashboardPage$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedDashboardPagesAction),
            switchMap(action => this.dashboardService.findPagedDashboardPages(action.filter, action.page)
                .pipe(
                    map((result) => findPagedDashboardPagesSuccessAction(result)),
                    catchError(error => of(findPagedDashboardPagesErrorAction(error)))
                )
            )
        ));

    findDashboardPageByCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDashboardPageByCodeAction),
            switchMap(action => this.dashboardService.findDashboardPageByCode(action.code)
                .pipe(
                    map((result) => findDashboardPageByCodeSuccessAction(result)),
                    catchError(error => of(findDashboardPageByCodeErrorAction(error))))),
        ));

    lookupDashboardPages$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupDashboardPagesAction),
            switchMap(action => this.dashboardService.lookupDashboardPages(action.filter)
                .pipe(
                    map((choices) => lookupDashboardPagesSuccessAction({choices: choices})),
                    catchError(error => of(lookupDashboardPagesErrorAction(error))))),
        ));

    saveDashboardPage$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveDashboardPageAction),
            switchMap((dashboardPage: DashboardPage) => this.dashboardService.saveDashboardPage(dashboardPage)
                .pipe(
                    mergeMap((success) => [
                        saveDashboardPageSuccessAction(success),
                        findPagedDashboardPagesAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Dashboard page has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveDashboardPageErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateDashboardPage$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateDashboardPageAction),
            switchMap((dashboardPage: DashboardPage) => this.dashboardService.updateDashboardPage(dashboardPage)
                .pipe(
                    mergeMap((success) => [
                        updateDashboardPageSuccessAction(success),
                        findPagedDashboardPagesAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Dashboard page has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateDashboardPageErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeDashboardPage$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeDashboardPageAction),
            switchMap((dashboardPage: DashboardPage) => this.dashboardService.removeDashboardPage(dashboardPage)
                .pipe(
                    mergeMap((success) => [
                        removeDashboardPageSuccessAction(success),
                        findPagedDashboardPagesAction({filter: '', page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Dashboard page has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeDashboardPageErrorAction(err),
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
