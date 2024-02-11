import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Day, DayResult} from '@app/shared/models/day.model';

export const FIND_DAYS = '[Day] Find Days';
export const FIND_DAYS_SUCCESS = '[Day] Find Days Success';
export const FIND_DAYS_ERROR = '[Day] Find Days Error';
export const FIND_DAY_BY_CODE = '[Day] Find Day By Code';
export const FIND_DAY_BY_CODE_SUCCESS = '[Day] Find Day By Code Success';
export const FIND_DAY_BY_CODE_ERROR = '[Day] Find Day By Code Error';
export const UPDATE_DAY = '[Day] Update Day';
export const UPDATE_DAY_SUCCESS = '[Day] Update Day Success';
export const UPDATE_DAY_ERROR = '[Day] Update Day Error';

export const findDaysAction = createAction(
    FIND_DAYS,
    props<{ month: number, year: number }>());

export const findDaysSuccessAction = createAction(
    FIND_DAYS_SUCCESS,
    props<{ days: Day[] }>());

export const findDaysErrorAction = createAction(
    FIND_DAYS_ERROR,
    props<ApplicationError>());

export const findDayByCodeAction = createAction(
    FIND_DAY_BY_CODE,
    props<{ code: string }>());

export const findDayByCodeSuccessAction = createAction(
    FIND_DAY_BY_CODE_SUCCESS,
    props<Day>());

export const findDayByCodeErrorAction = createAction(
    FIND_DAY_BY_CODE_ERROR,
    props<ApplicationError>());

export const updateDayAction = createAction(
    UPDATE_DAY,
    props<Day>());

export const updateDaySuccessAction = createAction(
    UPDATE_DAY_SUCCESS,
    props<ApplicationSuccess>());

export const updateDayErrorAction = createAction(
    UPDATE_DAY_ERROR,
    props<ApplicationError>());

