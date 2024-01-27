import {createAction, props} from '@ngrx/store';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {PasswordRecovery} from '@app/shared/models/password-recovery.model';

export const FORGET_PASSWORD = '[Recovery] Forget Password';
export const FORGET_PASSWORD_SUCCESS = '[Recovery] Forget Password Success';
export const FORGET_PASSWORD_ERROR = '[Recovery] Forget Password Error';
export const RESET_PASSWORD = '[Recovery] Reset Password';
export const RESET_PASSWORD_SUCCESS = '[Recovery] Reset Password Success';
export const RESET_PASSWORD_ERROR = '[Recovery] Reset Password Error';

export const passwordRecoveryAction = createAction(
    FORGET_PASSWORD,
    props<PasswordRecovery>());

export const passwordRecoverySuccessAction = createAction(
    FORGET_PASSWORD_SUCCESS,
    props<ApplicationSuccess>());

export const passwordRecoveryErrorAction = createAction(
    FORGET_PASSWORD_ERROR,
    props<ApplicationError>());

export const resetPasswordAction = createAction(
    RESET_PASSWORD,
    props<{ token: string, password: string }>());

export const resetPasswordSuccessAction = createAction(
    RESET_PASSWORD_SUCCESS,
    props<ApplicationSuccess>());

export const resetPasswordErrorAction = createAction(
    RESET_PASSWORD_ERROR,
    props<ApplicationError>());
