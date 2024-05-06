import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, switchMap} from 'rxjs/operators';
import {Store} from '@ngrx/store';
import {of} from 'rxjs';
import {IdentityService} from '@app/services/identity.service';
import {
    findPagedUsersAction,
    findPagedUsersErrorAction,
    findPagedUsersSuccessAction,
    findUserByUsernameAction,
    findUserByUsernameErrorAction,
    findUserByUsernameSuccessAction,
    findUserFormByUsernameAction,
    findUserFormByUsernameErrorAction,
    findUserFormByUsernameSuccessAction,
    lookupUsersAction,
    lookupUsersErrorAction,
    lookupUsersSuccessAction,
    registerUserAction,
    registerUserErrorAction,
    registerUserSuccessAction,
    removeUserAction,
    removeUserErrorAction,
    removeUserSuccessAction,
    updateUserAction,
    updateUserErrorAction,
    updateUserSuccessAction
} from '@app/identity/users/store/user.action';
import {toastSuccessAction} from '@app/shared/store/toast.action';

@Injectable()
export class UserEffects {

    constructor(private action$: Actions,
                private store: Store<any>,
                private identityService: IdentityService) {
    }

    findPagedUsers$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedUsersAction),
            switchMap(action => this.identityService.findPagedUsers(action.filter, action.page)
                .pipe(
                    map((result) => findPagedUsersSuccessAction(result)),
                    catchError(error => of(findPagedUsersErrorAction(error)))
                )
            )
        ));

    lookupPagedUser$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupUsersAction),
            switchMap(action => this.identityService.lookupUsers(action.filter)
                .pipe(
                    map((users) => lookupUsersSuccessAction({choices: users})),
                    catchError(error => of(lookupUsersErrorAction(error)))
                )
            )
        ));

    findUserByUsername$ = createEffect(() =>
        this.action$.pipe(
            ofType(findUserByUsernameAction),
            switchMap(action => this.identityService.findUserByUsername(action.name)
                .pipe(
                    map((result) => findUserByUsernameSuccessAction(result)),
                    catchError(error => of(findUserByUsernameErrorAction(error)))
                )
            )
        ));

    findUserFormByUsername$ = createEffect(() =>
        this.action$.pipe(
            ofType(findUserFormByUsernameAction),
            switchMap(action => this.identityService.findUserFormByUsername(action.name)
                .pipe(
                    map((result) => findUserFormByUsernameSuccessAction(result)),
                    catchError(error => of(findUserFormByUsernameErrorAction(error)))
                )
            )
        ));


    updateUser$ = createEffect(() =>
        this.action$.pipe(
            ofType(updateUserAction),
            switchMap(action => this.identityService.updateUser(action)
                .pipe(
                    concatMap((result) => [
                        updateUserSuccessAction(result),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'User has been updated'
                            }
                        }),
                    ]),
                    catchError(error => of(updateUserErrorAction(error))))),
        ));

    removeUser$ = createEffect(() =>
        this.action$.pipe(
            ofType(removeUserAction),
            switchMap(action => this.identityService.removeUser(action)
                .pipe(
                    concatMap((result) => [
                        removeUserSuccessAction(result),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'User has been deleted'
                            }
                        }),
                    ]),
                    catchError(error => of(removeUserErrorAction(error))))),
        ));


    // business
    registerUser$ = createEffect(() =>
        this.action$.pipe(
            ofType(registerUserAction),
            switchMap(action => this.identityService.registerUser(action)
                .pipe(
                    concatMap((result) => [
                        registerUserSuccessAction(result),
                        toastSuccessAction({
                            payload: {
                                life: 2000,
                                severity: 'success',
                                summary: 'Success',
                                detail: 'User has been registered'
                            }
                        }),
                    ]),
                    catchError(error => of(registerUserErrorAction(error))))),
        ));

}
