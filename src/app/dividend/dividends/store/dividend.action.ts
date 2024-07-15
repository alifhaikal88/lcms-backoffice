import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Dividend, DividendResult} from "@app/shared/models/dividend.model";

export const FIND_PAGED_DIVIDENDS = '[Dividend] Find Paged Dividends';
export const FIND_PAGED_DIVIDENDS_SUCCESS = '[Dividend] Find Paged Dividends Success';
export const FIND_PAGED_DIVIDENDS_ERROR = '[Dividend] Find Paged Dividends Error';
export const FIND_DIVIDEND_BY_UUID = '[Dividend] Find Dividend By Id ';
export const FIND_DIVIDEND_BY_UUID_SUCCESS = '[Dividend] Find Dividend By Id Success';
export const FIND_DIVIDEND_BY_UUID_ERROR = '[Dividend] Find Dividend By Id Error';
export const UPDATE_DIVIDEND = '[Dividend] Update Dividend';
export const UPDATE_DIVIDEND_SUCCESS = '[Dividend] Update Dividend Success';
export const UPDATE_DIVIDEND_ERROR = '[Dividend] Update Dividend Error';
// business


// navigate
export const NAVIGATE_TO_DIVIDEND = '[Dividend] Navigate to Dividend';
export const NAVIGATE_TO_DIVIDENDS = '[Dividend] Navigate to Dividend';

export const findPagedDividendsAction = createAction(
    FIND_PAGED_DIVIDENDS,
    props<{ filter: string, page: number }>());

export const findPagedDividendsSuccessAction = createAction(
    FIND_PAGED_DIVIDENDS_SUCCESS,
    props<DividendResult>());

export const findPagedDividendsErrorAction = createAction(
    FIND_PAGED_DIVIDENDS_ERROR,
    props<ApplicationError>());

export const findDividendByUuidAction = createAction(
    FIND_DIVIDEND_BY_UUID,
    props<{ uuid: string }>());

export const findDividendByUuidSuccessAction = createAction(
    FIND_DIVIDEND_BY_UUID_SUCCESS,
    props<Dividend>());

export const findDividendByUuidErrorAction = createAction(
    FIND_DIVIDEND_BY_UUID_ERROR,
    props<ApplicationError>());

export const updateDividendAction = createAction(
    UPDATE_DIVIDEND,
    props<Dividend>());

export const updateDividendSuccessAction = createAction(
    UPDATE_DIVIDEND_SUCCESS,
    props<ApplicationSuccess>());

export const updateDividendErrorAction = createAction(
    UPDATE_DIVIDEND_ERROR,
    props<ApplicationError>());


// related


// navigate
export const navigateToDividendAction = createAction(
    NAVIGATE_TO_DIVIDEND,
    props<{ id: number }>());

export const navigateToDividendsAction = createAction(
    NAVIGATE_TO_DIVIDENDS);
