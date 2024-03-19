import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {BusinessDay} from "@app/shared/models/business-day.model";

export const FIND_BUSINESS_DAYS = '[BusinessDay] y';
export const FIND_BUSINESS_DAYS_SUCCESS = '[BusinessDay] Find Days Success';
export const FIND_BUSINESS_DAYS_ERROR = '[BusinessDay] Find Days Error';
export const FIND_BUSINESS_DAY_BY_UUID = '[BusinessDay] Find Business BusinessDay By Uuid';
export const FIND_BUSINESS_DAY_BY_UUID_SUCCESS = '[BusinessDay] Find Business BusinessDay By Uuid Success';
export const FIND_BUSINESS_DAY_BY_UUID_ERROR = '[BusinessDay] Find Business BusinessDay By Uuid Error';
export const UPDATE_BUSINESS_DAY = '[BusinessDay] Update Business BusinessDay';
export const UPDATE_BUSINESS_DAY_SUCCESS = '[BusinessDay] Update Business BusinessDay Success';
export const UPDATE_BUSINESS_DAY_ERROR = '[BusinessDay] Update Business BusinessDay Error';

export const findBusinessDaysAction = createAction(
    FIND_BUSINESS_DAYS,
    props<{ month: number, year: number }>());

export const findBusinessDaysSuccessAction = createAction(
    FIND_BUSINESS_DAYS_SUCCESS,
    props<{ days: BusinessDay[] }>());

export const findBusinessDaysErrorAction = createAction(
    FIND_BUSINESS_DAYS_ERROR,
    props<ApplicationError>());

export const findBusinessDayByUuidAction = createAction(
    FIND_BUSINESS_DAY_BY_UUID,
    props<{ uuid: string }>());

export const findBusinessDayByUuidSuccessAction = createAction(
    FIND_BUSINESS_DAY_BY_UUID_SUCCESS,
    props<BusinessDay>());

export const findBusinessDayByUuidErrorAction = createAction(
    FIND_BUSINESS_DAY_BY_UUID_ERROR,
    props<ApplicationError>());

export const updateBusinessDayAction = createAction(
    UPDATE_BUSINESS_DAY,
    props<BusinessDay>());

export const updateBusinessDaySuccessAction = createAction(
    UPDATE_BUSINESS_DAY_SUCCESS,
    props<ApplicationSuccess>());

export const updateBusinessDayErrorAction = createAction(
    UPDATE_BUSINESS_DAY_ERROR,
    props<ApplicationError>());

