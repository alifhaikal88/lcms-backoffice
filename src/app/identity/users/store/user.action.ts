import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {User, UserResult} from '@app/shared/models/user.model';
import {UserDetail} from "@app/shared/models/user-registerer.model";

export const FIND_PAGED_USER = '[User] Find Paged user';
export const FIND_PAGED_USER_SUCCESS = '[User] Find Paged user Success';
export const FIND_PAGED_USER_ERROR = '[User] Find Paged user Error';
export const LOOKUP_USERS = '[User] Lookup Users';
export const LOOKUP_USERS_SUCCESS = '[User] Lookup Users Success';
export const LOOKUP_USERS_ERROR = '[User] Lookup Users Error';
export const FIND_USER_BY_USERNAME = '[User] Find User By Username';
export const FIND_USER_BY_USERNAME_SUCCESS = '[User] Find User By Username Success';
export const FIND_USER_BY_USERNAME_ERROR = '[User] Find User By Username Error';
export const SAVE_USER = '[User] Save user';
export const SAVE_USER_SUCCESS = '[User] Save user Success';
export const SAVE_USER_ERROR = '[User] Save user Error';
export const UPDATE_USER = '[User] Update user';
export const UPDATE_USER_SUCCESS = '[User] Update user Success';
export const UPDATE_USER_ERROR = '[User] Update user Error';
export const REMOVE_USER = '[User] Remove user';
export const REMOVE_USER_SUCCESS = '[User] Remove user Success';
export const REMOVE_USER_ERROR = '[User] Remove user Error';

export const lookupUsersAction = createAction(
    LOOKUP_USERS,
    props<{ filter: string }>());

export const lookupUsersSuccessAction = createAction(
    LOOKUP_USERS_SUCCESS,
    props<{ choices: User[] }>());

export const lookupUsersErrorAction = createAction(
    LOOKUP_USERS_ERROR,
    props<ApplicationError>());

export const findPagedUsersAction = createAction(
    FIND_PAGED_USER,
    props<{ filter: string, page: number }>());

export const findPagedUsersSuccessAction = createAction(
    FIND_PAGED_USER_SUCCESS,
    props<UserResult>());

export const findPagedUsersErrorAction = createAction(
    FIND_PAGED_USER_ERROR,
    props<ApplicationError>());


export const findUserByUsernameAction = createAction(
    FIND_USER_BY_USERNAME,
    props<{ name: string }>());

export const findUserByUsernameSuccessAction = createAction(
    FIND_USER_BY_USERNAME_SUCCESS,
    props<User>());

export const findUserByUsernameErrorAction = createAction(
    FIND_USER_BY_USERNAME_ERROR,
    props<ApplicationError>());

export const findUserFormByUsernameAction = createAction(
    FIND_USER_BY_USERNAME,
    props<{ name: string }>());

export const findUserFormByUsernameSuccessAction = createAction(
    FIND_USER_BY_USERNAME_SUCCESS,
    props<UserDetail>());

export const findUserFormByUsernameErrorAction = createAction(
    FIND_USER_BY_USERNAME_ERROR,
    props<ApplicationError>());

export const registerUserAction = createAction(
    SAVE_USER,
    props<UserDetail>());

export const registerUserSuccessAction = createAction(
    SAVE_USER_SUCCESS,
    props<ApplicationSuccess>());

export const registerUserErrorAction = createAction(
    SAVE_USER_ERROR,
    props<ApplicationError>());

export const updateUserAction = createAction(
    UPDATE_USER,
    props<UserDetail>());

export const updateUserSuccessAction = createAction(
    UPDATE_USER_SUCCESS,
    props<ApplicationSuccess>());

export const updateUserErrorAction = createAction(
    UPDATE_USER_ERROR,
    props<ApplicationError>());

export const removeUserAction = createAction(
    REMOVE_USER,
    props<User>());

export const removeUserSuccessAction = createAction(
    REMOVE_USER_SUCCESS,
    props<ApplicationSuccess>());

export const removeUserErrorAction = createAction(
    REMOVE_USER_ERROR,
    props<ApplicationError>());

