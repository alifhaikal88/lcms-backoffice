import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, switchMap, tap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import {of} from 'rxjs';
import {IdentityService} from '@app/services/identity.service';
import {toastErrorAction, toastSuccessAction} from '@app/shared/state/toast.action';
import {Router} from '@angular/router';
import {
    activateStaffAction,
    activateStaffErrorAction,
    activateStaffSuccessAction,
    deactivateStaffAction,
    deactivateStaffErrorAction,
    deactivateStaffSuccessAction,
    findPagedStaffAction,
    findPagedStaffErrorAction,
    findPagedStaffSuccessAction,
    findStaffByUsernameAction,
    findStaffByUsernameErrorAction,
    findStaffByUsernameSuccessAction,
    findStaffDetailByUsernameAction,
    findStaffDetailByUsernameErrorAction,
    findStaffDetailByUsernameSuccessAction,
    findStaffsAction,
    findStaffsSuccessAction,
    navigateToStaffListAction,
    registerStaffAction,
    registerStaffErrorAction,
    registerStaffSuccessAction,
    removeStaffAction,
    removeStaffErrorAction,
    removeStaffSuccessAction,
    resetPasswordStaffAction,
    resetPasswordStaffErrorAction,
    resetPasswordStaffSuccessAction,
    updateStaffAction,
    updateStaffErrorAction,
    updateStaffSuccessAction
} from '@app/identity/staffs/state/staff.action';
import {selectStaffDetail} from "@app/identity/staffs/state/staff.selector";
import {TypedAction} from "@ngrx/store/src/models";
import {StaffDetail} from "@app/shared/models/staff-detail.model";

@Injectable()
export class StaffEffects {

    findStaffs$ = createEffect(() =>
        this.action$.pipe(
            ofType(findStaffsAction),
            switchMap(action => this.identityService.findStaffs(action.filter)
                .pipe(
                    map(staffs => findStaffsSuccessAction({staffs})),
                    catchError(error => of(findPagedStaffErrorAction(error)))
                )
            )
        ));

    findPagedStaff$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedStaffAction),
            switchMap(action => this.identityService.findPagedStaff(action.filter, action.page)
                .pipe(
                    map((result) => findPagedStaffSuccessAction(result)),
                    catchError(error => of(findPagedStaffErrorAction(error)))
                )
            )
        ));

    findStaffByUsername$ = createEffect(() =>
        this.action$.pipe(
            ofType(findStaffByUsernameAction),
            switchMap(action => this.identityService.findStaffByUsername(action.username)
                .pipe(
                    map((result) => findStaffByUsernameSuccessAction(result)),
                    catchError(error => of(findStaffByUsernameErrorAction(error)))
                )
            )
        ));

    findStaffDetailByUsername$ = createEffect(() =>
        this.action$.pipe(
            ofType(findStaffDetailByUsernameAction),
            switchMap(action => this.identityService.findStaffDetailByUsername(action.name)
                .pipe(
                    map((result) => findStaffDetailByUsernameSuccessAction(result)),
                    catchError(error => of(findStaffDetailByUsernameErrorAction(error)))
                )
            )
        ));

    updateStaff$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateStaffAction),
            switchMap(action => this.identityService.updateStaff(action)
                .pipe(
                    concatMap((result) => [
                        updateStaffSuccessAction(result),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Staff has been updated'
                            }
                        }),
                    ]),
                    catchError(error => of(updateStaffErrorAction(error),
                        toastErrorAction({
                            payload: {
                                life: 2000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: error.error.message,
                            }
                        })
                    )))),
        ));

    removeStaff$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeStaffAction),
            switchMap(action => this.identityService.removeStaff(action)
                .pipe(
                    concatMap((result) => [
                        removeStaffSuccessAction(result),
                        navigateToStaffListAction(),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Staff has been deleted'
                            }
                        }),
                    ]),
                    catchError(error => of(removeStaffErrorAction(error),
                        toastErrorAction({
                            payload: {
                                life: 2000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: error.error.message,
                            }
                        }))))),
        ));

    resetPasswordStaff$ = createEffect(() =>
        this.action$.pipe(
            ofType(resetPasswordStaffAction),
            switchMap(action => this.identityService.resetPasswordStaff(action.staff, action.resetter)
                .pipe(
                    concatMap((result) => [
                        resetPasswordStaffSuccessAction(result),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Staff password has been reset'
                            }
                        }),
                    ]),
                    catchError(error => of(resetPasswordStaffErrorAction(error),
                        toastErrorAction({
                            payload: {
                                life: 2000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: error.error.message,
                            }
                        })
                    )))),
        ));


    // business
    registerStaff$ = createEffect(() =>
        this.action$.pipe(
            ofType(registerStaffAction),
            switchMap(action => this.identityService.registerStaff(action)
                .pipe(
                    concatMap((result) => [
                        registerStaffSuccessAction(result),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'Staff has been registered'
                            }
                        }),
                        findPagedStaffAction({filter: '', page: 1}),
                    ]),
                    catchError(error => of(registerStaffErrorAction(error),
                        toastErrorAction({
                            payload: {
                                life: 2000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: error.error.message,
                            }
                        }))))),
        ));


    activateStaff$ = createEffect(() =>
        this.action$.pipe(
            ofType(activateStaffAction),
            switchMap(action => this.identityService.activateStaff(action)
                .pipe(
                    concatMap((result) => [
                        activateStaffSuccessAction(result),
                    ]),
                    catchError(error => of(activateStaffErrorAction(error),
                        toastErrorAction({
                            payload: {
                                life: 2000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: error.error.message,
                            }
                        })
                    )))),
            withLatestFrom(this.store.pipe(select(selectStaffDetail))),
            concatMap(([action, staffDetail]: [TypedAction<any>, StaffDetail]) => [
                findStaffDetailByUsernameAction({name: staffDetail.name}),
                toastSuccessAction({
                    payload: {
                        life: 2000,
                        severity: 'success',
                        summary: 'Success',
                        detail: 'Staff has been activated'
                    }
                })
            ])
        ));

    deactivateStaff$ = createEffect(() =>
        this.action$.pipe(
            ofType(deactivateStaffAction),
            switchMap(action => this.identityService.deactivateStaff(action)
                .pipe(
                    concatMap((result) => [
                        deactivateStaffSuccessAction(result),
                    ]),
                    catchError(error => of(deactivateStaffErrorAction(error),
                        toastErrorAction({
                            payload: {
                                life: 2000,
                                severity: 'error',
                                summary: 'Fail',
                                detail: error.error.message,
                            }
                        })
                    )))),
            withLatestFrom(this.store.pipe(select(selectStaffDetail))),
            concatMap(([action, staffDetail]: [TypedAction<any>, StaffDetail]) => [
                findStaffDetailByUsernameAction({name: staffDetail.name}),
                toastSuccessAction({
                    payload: {
                        life: 2000,
                        severity: 'success',
                        summary: 'Success',
                        detail: 'Staff has been deactivated'
                    }
                })
            ])
        ));


    navigateToStaffList$ = createEffect(() =>
            this.action$.pipe(
                ofType(navigateToStaffListAction),
                tap(() => this.router.navigate(['/administration/staffs']))),
        {dispatch: false}
    );

    constructor(private action$: Actions,
                private store: Store<any>,
                private router: Router,
                private identityService: IdentityService) {
    }
}
