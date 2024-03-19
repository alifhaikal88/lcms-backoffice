import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {RecoveryService} from '@app/services/recovery.service';
import {
    passwordRecoveryAction,
    passwordRecoveryErrorAction,
    passwordRecoverySuccessAction,
    resetPasswordAction,
    resetPasswordErrorAction,
    resetPasswordSuccessAction
} from '@app/recovery/store/recovery.action';
import {catchError, concatMap, switchMap} from 'rxjs/operators';
import {toastErrorAction, toastSuccessAction} from '@app/shared/store/toast.action';
import {of} from 'rxjs';

@Injectable()
export class RecoveryEffect {

    passwordRecovery$ = createEffect(() =>
        this.actions$.pipe(
            ofType(passwordRecoveryAction),
            switchMap(recovery => this.recoveryService.passwordRecovery(recovery)
                .pipe(
                    concatMap((payload) => [
                        passwordRecoverySuccessAction(payload),
                        toastSuccessAction({
                            payload: {
                                life: 5000,
                                severity: 'success',
                                summary: payload.status,
                                detail: 'Email has been sent!'
                            }
                        })
                    ]),
                    catchError(err => of(passwordRecoveryErrorAction(err),
                        toastSuccessAction({
                            payload: {
                                life: 5000,
                                severity: 'warn',
                                summary: 'Fail',
                                detail: 'Unable to send email!'
                            }
                        }),
                    ))
                ))
        ));

    resetPassword$ = createEffect(() =>
        this.actions$.pipe(
            ofType(resetPasswordAction),
            switchMap(payload => this.recoveryService.resetPassword(payload.token, payload.password)
                .pipe(
                    concatMap(success => [
                        resetPasswordSuccessAction(success),
                        toastSuccessAction({
                            payload: {
                                life: 5000,
                                severity: 'success',
                                summary: success.status,
                                detail: success.message
                            }
                        }),
                        // this.router.navigateByUrl('/login'),
                    ]),
                    catchError(err => of(resetPasswordErrorAction(err),
                        toastErrorAction({
                            payload: {
                                life: 5000,
                                severity: 'success',
                                summary: 'Fail',
                                detail: err.error.message
                            }
                        }),
                    ))
                )
            )
        ));

    constructor(private actions$: Actions,
                private store: Store<any>,
                private router: Router,
                private recoveryService: RecoveryService) {

    }

}
