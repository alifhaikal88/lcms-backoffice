import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {BusinessYear, BusinessYearResult} from '@app/shared/models/business-year.model';
import {BusinessMonth} from "@app/shared/models/business-month.model";

export const FIND_PAGED_BUSINESS_YEARS = '[BusinessYear] Find Paged Business Years';
export const FIND_PAGED_BUSINESS_YEARS_SUCCESS = '[BusinessYear] Find Paged Business Years Success';
export const FIND_PAGED_BUSINESS_YEARS_ERROR = '[BusinessYear] Find Paged Business Years Error';
export const LOOKUP_BUSINESS_YEARS = '[BusinessYear] Lookup Business Years';
export const LOOKUP_BUSINESS_YEARS_SUCCESS = '[BusinessYear] Lookup Business Years Success';
export const LOOKUP_BUSINESS_YEARS_ERROR = '[BusinessYear] Lookup Business Years Error';
export const FIND_BUSINESS_YEAR_BY_CODE = '[BusinessYear] Find Business Year By Code';
export const FIND_BUSINESS_YEAR_BY_CODE_SUCCESS = '[BusinessYear] Find Business Year By Code Success';
export const FIND_BUSINESS_YEAR_BY_CODE_ERROR = '[BusinessYear] Find Business Year By Code Error';
export const SAVE_BUSINESS_YEAR = '[BusinessYear] Save Business Year';
export const SAVE_BUSINESS_YEAR_SUCCESS = '[BusinessYear] Save Business Year Success';
export const SAVE_BUSINESS_YEAR_ERROR = '[BusinessYear] Save Business Year Error';
export const UPDATE_BUSINESS_YEAR = '[BusinessYear] Update Business Year';
export const UPDATE_BUSINESS_YEAR_SUCCESS = '[BusinessYear] Update Business Year Success';
export const UPDATE_BUSINESS_YEAR_ERROR = '[BusinessYear] Update Business Year Error';
export const REMOVE_BUSINESS_YEAR = '[BusinessYear] Remove Business Year';
export const REMOVE_BUSINESS_YEAR_SUCCESS = '[BusinessYear] Remove Business Year Success';
export const REMOVE_BUSINESS_YEAR_ERROR = '[BusinessYear] Remove Business Year Error';

// months
export const FIND_BUSINESS_MONTHS = '[BusinessYear] Find Business Months';
export const FIND_BUSINESS_MONTHS_SUCCESS = '[BusinessYear] Find Business Months Success';
export const FIND_BUSINESS_MONTHS_ERROR = '[BusinessYear] Find Business Months Error';


export const findPagedBusinessYearsAction = createAction(
    FIND_PAGED_BUSINESS_YEARS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedBusinessYearsSuccessAction = createAction(
    FIND_PAGED_BUSINESS_YEARS_SUCCESS,
    props<BusinessYearResult>());

export const findPagedBusinessYearsErrorAction = createAction(
    FIND_PAGED_BUSINESS_YEARS_ERROR,
    props<ApplicationError>());


export const lookupBusinessYearsAction = createAction(
    LOOKUP_BUSINESS_YEARS,
    props<{ filter: string }>());

export const lookupBusinessYearsSuccessAction = createAction(
    LOOKUP_BUSINESS_YEARS_SUCCESS,
    props<{ choices: BusinessYear[] }>());

export const lookupBusinessYearsErrorAction = createAction(
    LOOKUP_BUSINESS_YEARS_ERROR,
    props<ApplicationError>());

export const findBusinessYearByCodeAction = createAction(
    FIND_BUSINESS_YEAR_BY_CODE,
    props<{ code: string }>());

export const findBusinessYearByCodeSuccessAction = createAction(
    FIND_BUSINESS_YEAR_BY_CODE_SUCCESS,
    props<BusinessYear>());

export const findBusinessYearByCodeErrorAction = createAction(
    FIND_BUSINESS_YEAR_BY_CODE_ERROR,
    props<ApplicationError>());


export const updateBusinessYearAction = createAction(
    UPDATE_BUSINESS_YEAR,
    props<BusinessYear>());

export const updateBusinessYearSuccessAction = createAction(
    UPDATE_BUSINESS_YEAR_SUCCESS,
    props<ApplicationSuccess>());

export const updateBusinessYearErrorAction = createAction(
    UPDATE_BUSINESS_YEAR_ERROR,
    props<ApplicationError>());

export const removeBusinessYearAction = createAction(
    REMOVE_BUSINESS_YEAR,
    props<BusinessYear>());

export const removeBusinessYearSuccessAction = createAction(
    REMOVE_BUSINESS_YEAR_SUCCESS,
    props<ApplicationSuccess>());

export const removeBusinessYearErrorAction = createAction(
    REMOVE_BUSINESS_YEAR_ERROR,
    props<ApplicationError>());

// months
export const findBusinessMonthsAction = createAction(
    FIND_BUSINESS_MONTHS,
    props<BusinessYear>());

export const findBusinessMonthsSuccessAction = createAction(
    FIND_BUSINESS_MONTHS_SUCCESS,
    props<{ months: BusinessMonth[] }>());

export const findBusinessMonthsErrorAction = createAction(
    FIND_BUSINESS_MONTHS_ERROR,
    props<ApplicationError>());
