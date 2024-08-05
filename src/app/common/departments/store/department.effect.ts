import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {CommonService} from '@app/services/common.service';
import {
    findDepartmentByCodeAction,
    findDepartmentByCodeErrorAction,
    findDepartmentByCodeSuccessAction,
    findDepartmentsAction,
    findDepartmentsErrorAction,
    findDepartmentsSuccessAction,
    findPagedDepartmentsAction,
    findPagedDepartmentsErrorAction,
    findPagedDepartmentsSuccessAction,
    removeDepartmentAction,
    removeDepartmentErrorAction,
    removeDepartmentSuccessAction,
    saveDepartmentAction,
    saveDepartmentErrorAction,
    saveDepartmentSuccessAction,
    updateDepartmentAction,
    updateDepartmentErrorAction,
    updateDepartmentSuccessAction
} from './department.action';
import {Department} from '@app/shared/models/department.model';
import {Router} from "@angular/router";

@Injectable()
export class DepartmentEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private commonService: CommonService) {
    }

    findPagedDepartment$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedDepartmentsAction),
            switchMap(action => this.commonService.findPagedDepartments(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedDepartmentsSuccessAction(result)),
                    catchError(error => of(findPagedDepartmentsErrorAction(error)))
                )
            )
        ));

    findDepartmentByCode$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDepartmentByCodeAction),
            switchMap(action => this.commonService.findDepartmentByCode(action.code)
                .pipe(
                    map((result) => findDepartmentByCodeSuccessAction(result)),
                    catchError(error => of(findDepartmentByCodeErrorAction(error))))),
        ));

    findDepartments$ = createEffect(() =>
        this.action$.pipe(
            ofType(findDepartmentsAction),
            switchMap(action => this.commonService.findDepartments(action.filter)
                .pipe(
                    map((departments) => findDepartmentsSuccessAction({departments})),
                    catchError(error => of(findDepartmentsErrorAction(error))))),
        ));

    saveDepartment$ = createEffect(() =>
        this.action$.pipe(
            ofType(saveDepartmentAction),
            switchMap((department: Department) => this.commonService.saveDepartment(department)
                .pipe(
                    mergeMap((success) => [
                        saveDepartmentSuccessAction(success),
                        findPagedDepartmentsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Department has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        saveDepartmentErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    updateDepartment$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateDepartmentAction),
            switchMap((department: Department) => this.commonService.updateDepartment(department)
                .pipe(
                    mergeMap((success) => [
                        updateDepartmentSuccessAction(success),
                        findPagedDepartmentsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Department has been saved'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        updateDepartmentErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        })))
                ))));

    removeDepartment$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeDepartmentAction),
            switchMap((department: Department) => this.commonService.removeDepartment(department)
                .pipe(
                    mergeMap((success) => [
                        removeDepartmentSuccessAction(success),
                        findPagedDepartmentsAction({filter: '', limit: 100, page: 1}),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Department has been removed'
                            }
                        }),
                    ]),
                    catchError(err => of(
                        removeDepartmentErrorAction(err),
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
