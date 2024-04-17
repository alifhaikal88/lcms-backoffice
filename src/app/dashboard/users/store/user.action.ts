import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {UserProfile} from "@app/shared/models/user-profile.model";

export const FIND_MY_USER_PROFILE = '[User] Find My User Profile';
export const FIND_MY_USER_PROFILE_SUCCESS = '[User] Find My User Profile Success';
export const FIND_MY_USER_PROFILE_ERROR = '[User] Find My User Profile Error';

export const UPDATE_MY_USER_PROFILE = '[User] Update My User Profile';
export const UPDATE_MY_USER_PROFILE_SUCCESS = '[User] Update My User Profile Success';
export const UPDATE_MY_USER_PROFILE_ERROR = '[User] Update My User Profile Error';

export const findMyUserProfileAction = createAction(
    FIND_MY_USER_PROFILE);

export const findMyUserProfileSuccessAction = createAction(
    FIND_MY_USER_PROFILE_SUCCESS,
    props<UserProfile>());

export const findMyUserProfileErrorAction = createAction(
    FIND_MY_USER_PROFILE_ERROR,
    props<ApplicationError>());

export const updateMyUserProfileAction = createAction(
    UPDATE_MY_USER_PROFILE,
    props<UserProfile>());

export const updateMyUserProfileSuccessAction = createAction(
    UPDATE_MY_USER_PROFILE_SUCCESS,
    props<UserProfile>());

export const updateMyUserProfileErrorAction = createAction(
    UPDATE_MY_USER_PROFILE_ERROR,
    props<ApplicationError>());
