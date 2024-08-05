import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {CountryCode, CountryCodeResult} from '@app/shared/models/country-code.model';

export const FIND_PAGED_COUNTRY_CODES = '[CountryCode] Find Paged Country Codes';
export const FIND_PAGED_COUNTRY_CODES_SUCCESS = '[CountryCode] Find Paged Country Codes Success';
export const FIND_PAGED_COUNTRY_CODES_ERROR = '[CountryCode] Find Paged Country Codes Error';
export const FIND_COUNTRY_CODES = '[CountryCode] Find Country Codes';
export const FIND_COUNTRY_CODES_SUCCESS = '[CountryCode] Find Country Codes Success';
export const FIND_COUNTRY_CODES_ERROR = '[CountryCode] Find Country Codes Error';
export const FIND_COUNTRY_CODE_BY_CODE = '[CountryCode] Find Country Code By Code';
export const FIND_COUNTRY_CODE_BY_CODE_SUCCESS = '[CountryCode] Find Country Code By Code Success';
export const FIND_COUNTRY_CODE_BY_CODE_ERROR = '[CountryCode] Find Country Code By Code Error';
export const SAVE_COUNTRY_CODE = '[CountryCode] Save Country Code';
export const SAVE_COUNTRY_CODE_SUCCESS = '[CountryCode] Save Country Code Success';
export const SAVE_COUNTRY_CODE_ERROR = '[CountryCode] Save Country Code Error';
export const UPDATE_COUNTRY_CODE = '[CountryCode] Update Country Code';
export const UPDATE_COUNTRY_CODE_SUCCESS = '[CountryCode] Update Country Code Success';
export const UPDATE_COUNTRY_CODE_ERROR = '[CountryCode] Update Country Code Error';
export const REMOVE_COUNTRY_CODE = '[CountryCode] Remove Country Code';
export const REMOVE_COUNTRY_CODE_SUCCESS = '[CountryCode] Remove Country Code Success';
export const REMOVE_COUNTRY_CODE_ERROR = '[CountryCode] Remove Country Code Error';


export const findPagedCountryCodesAction = createAction(
    FIND_PAGED_COUNTRY_CODES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedCountryCodesSuccessAction = createAction(
    FIND_PAGED_COUNTRY_CODES_SUCCESS,
    props<CountryCodeResult>());

export const findPagedCountryCodesErrorAction = createAction(
    FIND_PAGED_COUNTRY_CODES_ERROR,
    props<ApplicationError>());


export const findCountryCodesAction = createAction(
    FIND_COUNTRY_CODES,
    props<{ filter: string }>());

export const findCountryCodesSuccessAction = createAction(
    FIND_COUNTRY_CODES_SUCCESS,
    props<{ countryCodes: CountryCode[] }>());

export const findCountryCodesErrorAction = createAction(
    FIND_COUNTRY_CODES_ERROR,
    props<ApplicationError>());

export const findCountryCodeByCodeAction = createAction(
    FIND_COUNTRY_CODE_BY_CODE,
    props<{ id: number }>());

export const findCountryCodeByCodeSuccessAction = createAction(
    FIND_COUNTRY_CODE_BY_CODE_SUCCESS,
    props<CountryCode>());

export const findCountryCodeByCodeErrorAction = createAction(
    FIND_COUNTRY_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveCountryCodeAction = createAction(
    SAVE_COUNTRY_CODE,
    props<CountryCode>());

export const saveCountryCodeSuccessAction = createAction(
    SAVE_COUNTRY_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveCountryCodeErrorAction = createAction(
    SAVE_COUNTRY_CODE_ERROR,
    props<ApplicationError>());

export const updateCountryCodeAction = createAction(
    UPDATE_COUNTRY_CODE,
    props<CountryCode>());

export const updateCountryCodeSuccessAction = createAction(
    UPDATE_COUNTRY_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateCountryCodeErrorAction = createAction(
    UPDATE_COUNTRY_CODE_ERROR,
    props<ApplicationError>());

export const removeCountryCodeAction = createAction(
    REMOVE_COUNTRY_CODE,
    props<CountryCode>());

export const removeCountryCodeSuccessAction = createAction(
    REMOVE_COUNTRY_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeCountryCodeErrorAction = createAction(
    REMOVE_COUNTRY_CODE_ERROR,
    props<ApplicationError>());

