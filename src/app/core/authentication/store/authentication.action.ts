import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {LoginRequest} from '@app/core/authentication/models/login-request.model';
import {createAction, props} from "@ngrx/store";

export const LOGIN = '[Authentication] Login';
export const LOGIN_SUCCESS: string = '[Authentication] Login Success';
export const LOGIN_ERROR = '[Authentication] Login Error';
export const LOGOUT = '[Authentication] Logout';
export const LOGOUT_SUCCESS = '[Authentication] Logout Success';
export const LOGOUT_ERROR = '[Authentication] Logout Error';
export const SET_TOKEN = '[Authentication] Set Token';
export const NOTIFY_TIMEOUT = '[Authentication] Notify Time Out';

export const loginAction = createAction(
    LOGIN,
    props<LoginRequest>(),
);

export const loginSuccessAction = createAction(
    LOGIN_SUCCESS,
    props<{ username: string | null, token: string }>());

export const loginErrorAction = createAction(
    LOGIN_ERROR,
    props<ApplicationError>());

export const logoutAction = createAction(
    LOGOUT);

export const logoutSuccessAction = createAction(
    LOGOUT_SUCCESS,
    props<ApplicationSuccess>());


export const logoutErrorAction = createAction(
    LOGOUT_ERROR,
    props<ApplicationError>());


export const setTokenAction = createAction(
    SET_TOKEN,
    props<{ token: string }>());

export const notifyTimeoutAction = createAction(
    NOTIFY_TIMEOUT);
