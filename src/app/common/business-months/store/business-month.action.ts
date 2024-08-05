import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {BusinessMonth, BusinessMonthResult} from '@app/shared/models/business-month.model';

export const FIND_PAGED_BUSINESS_MONTHS = '[BusinessMonth] Find Paged Business Months';
export const FIND_PAGED_BUSINESS_MONTHS_SUCCESS = '[BusinessMonth] Find Paged Business Months Success';
export const FIND_PAGED_BUSINESS_MONTHS_ERROR = '[BusinessMonth] Find Paged Business Months Error';
export const LOOKUP_BUSINESS_MONTHS = '[BusinessMonth] Lookup Business Months';
export const LOOKUP_BUSINESS_MONTHS_SUCCESS = '[BusinessMonth] Lookup Business Months Success';
export const LOOKUP_BUSINESS_MONTHS_ERROR = '[BusinessMonth] Lookup Business Months Error';
export const FIND_BUSINESS_MONTH_BY_CODE = '[BusinessMonth] Find Business Month By Code';
export const FIND_BUSINESS_MONTH_BY_CODE_SUCCESS = '[BusinessMonth] Find Business Month By Code Success';
export const FIND_BUSINESS_MONTH_BY_CODE_ERROR = '[BusinessMonth] Find Business Month By Code Error';
export const SAVE_BUSINESS_MONTH = '[BusinessMonth] Save Business Month';
export const SAVE_BUSINESS_MONTH_SUCCESS = '[BusinessMonth] Save Business Month Success';
export const SAVE_BUSINESS_MONTH_ERROR = '[BusinessMonth] Save Business Month Error';
export const UPDATE_BUSINESS_MONTH = '[BusinessMonth] Update Business Month';
export const UPDATE_BUSINESS_MONTH_SUCCESS = '[BusinessMonth] Update Business Month Success';
export const UPDATE_BUSINESS_MONTH_ERROR = '[BusinessMonth] Update Business Month Error';
export const REMOVE_BUSINESS_MONTH = '[BusinessMonth] Remove Business Month';
export const REMOVE_BUSINESS_MONTH_SUCCESS = '[BusinessMonth] Remove Business Month Success';
export const REMOVE_BUSINESS_MONTH_ERROR = '[BusinessMonth] Remove Business Month Error';


export const findPagedBusinessMonthsAction = createAction(
    FIND_PAGED_BUSINESS_MONTHS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedBusinessMonthsSuccessAction = createAction(
    FIND_PAGED_BUSINESS_MONTHS_SUCCESS,
    props<BusinessMonthResult>());

export const findPagedBusinessMonthsErrorAction = createAction(
    FIND_PAGED_BUSINESS_MONTHS_ERROR,
    props<ApplicationError>());


export const lookupBusinessMonthsAction = createAction(
    LOOKUP_BUSINESS_MONTHS,
    props<{ filter: string }>());

export const lookupBusinessMonthsSuccessAction = createAction(
    LOOKUP_BUSINESS_MONTHS_SUCCESS,
    props<{ choices: BusinessMonth[] }>());

export const lookupBusinessMonthsErrorAction = createAction(
    LOOKUP_BUSINESS_MONTHS_ERROR,
    props<ApplicationError>());

export const findBusinessMonthByCodeAction = createAction(
    FIND_BUSINESS_MONTH_BY_CODE,
    props<{ code: string }>());

export const findBusinessMonthByCodeSuccessAction = createAction(
    FIND_BUSINESS_MONTH_BY_CODE_SUCCESS,
    props<BusinessMonth>());

export const findBusinessMonthByCodeErrorAction = createAction(
    FIND_BUSINESS_MONTH_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveBusinessMonthAction = createAction(
    SAVE_BUSINESS_MONTH,
    props<BusinessMonth>());

export const saveBusinessMonthSuccessAction = createAction(
    SAVE_BUSINESS_MONTH_SUCCESS,
    props<ApplicationSuccess>());

export const saveBusinessMonthErrorAction = createAction(
    SAVE_BUSINESS_MONTH_ERROR,
    props<ApplicationError>());

export const updateBusinessMonthAction = createAction(
    UPDATE_BUSINESS_MONTH,
    props<BusinessMonth>());

export const updateBusinessMonthSuccessAction = createAction(
    UPDATE_BUSINESS_MONTH_SUCCESS,
    props<ApplicationSuccess>());

export const updateBusinessMonthErrorAction = createAction(
    UPDATE_BUSINESS_MONTH_ERROR,
    props<ApplicationError>());

export const removeBusinessMonthAction = createAction(
    REMOVE_BUSINESS_MONTH,
    props<BusinessMonth>());

export const removeBusinessMonthSuccessAction = createAction(
    REMOVE_BUSINESS_MONTH_SUCCESS,
    props<ApplicationSuccess>());

export const removeBusinessMonthErrorAction = createAction(
    REMOVE_BUSINESS_MONTH_ERROR,
    props<ApplicationError>());

