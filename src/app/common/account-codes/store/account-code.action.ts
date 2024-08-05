import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {AccountCode, AccountCodeResult} from '@app/shared/models/account-code.model';

export const FIND_PAGED_ACCOUNT_CODES = '[AccountCode] Find Paged Account Codes';
export const FIND_PAGED_ACCOUNT_CODES_SUCCESS = '[AccountCode] Find Paged Account Codes Success';
export const FIND_PAGED_ACCOUNT_CODES_ERROR = '[AccountCode] Find Paged Account Codes Error';
export const LOOKUP_ACCOUNT_CODES = '[AccountCode] Lookup Account Codes';
export const LOOKUP_ACCOUNT_CODES_SUCCESS = '[AccountCode] Lookup Account Codes Success';
export const LOOKUP_ACCOUNT_CODES_ERROR = '[AccountCode] Lookup Account Codes Error';
export const FIND_ACCOUNT_CODE_BY_CODE = '[AccountCode] Find Account Code By Code';
export const FIND_ACCOUNT_CODE_BY_CODE_SUCCESS = '[AccountCode] Find Account Code By Code Success';
export const FIND_ACCOUNT_CODE_BY_CODE_ERROR = '[AccountCode] Find Account Code By Code Error';
export const SAVE_ACCOUNT_CODE = '[AccountCode] Save Account Code';
export const SAVE_ACCOUNT_CODE_SUCCESS = '[AccountCode] Save Account Code Success';
export const SAVE_ACCOUNT_CODE_ERROR = '[AccountCode] Save Account Code Error';
export const UPDATE_ACCOUNT_CODE = '[AccountCode] Update Account Code';
export const UPDATE_ACCOUNT_CODE_SUCCESS = '[AccountCode] Update Account Code Success';
export const UPDATE_ACCOUNT_CODE_ERROR = '[AccountCode] Update Account Code Error';
export const REMOVE_ACCOUNT_CODE = '[AccountCode] Remove Account Code';
export const REMOVE_ACCOUNT_CODE_SUCCESS = '[AccountCode] Remove Account Code Success';
export const REMOVE_ACCOUNT_CODE_ERROR = '[AccountCode] Remove Account Code Error';


export const findPagedAccountCodesAction = createAction(
    FIND_PAGED_ACCOUNT_CODES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedAccountCodesSuccessAction = createAction(
    FIND_PAGED_ACCOUNT_CODES_SUCCESS,
    props<AccountCodeResult>());

export const findPagedAccountCodesErrorAction = createAction(
    FIND_PAGED_ACCOUNT_CODES_ERROR,
    props<ApplicationError>());


export const lookupAccountCodesAction = createAction(
    LOOKUP_ACCOUNT_CODES,
    props<{ filter: string }>());

export const lookupAccountCodesSuccessAction = createAction(
    LOOKUP_ACCOUNT_CODES_SUCCESS,
    props<{ choices: AccountCode[] }>());

export const lookupAccountCodesErrorAction = createAction(
    LOOKUP_ACCOUNT_CODES_ERROR,
    props<ApplicationError>());

export const findAccountCodeByCodeAction = createAction(
    FIND_ACCOUNT_CODE_BY_CODE,
    props<{ id: number }>());

export const findAccountCodeByCodeSuccessAction = createAction(
    FIND_ACCOUNT_CODE_BY_CODE_SUCCESS,
    props<AccountCode>());

export const findAccountCodeByCodeErrorAction = createAction(
    FIND_ACCOUNT_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveAccountCodeAction = createAction(
    SAVE_ACCOUNT_CODE,
    props<AccountCode>());

export const saveAccountCodeSuccessAction = createAction(
    SAVE_ACCOUNT_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveAccountCodeErrorAction = createAction(
    SAVE_ACCOUNT_CODE_ERROR,
    props<ApplicationError>());

export const updateAccountCodeAction = createAction(
    UPDATE_ACCOUNT_CODE,
    props<AccountCode>());

export const updateAccountCodeSuccessAction = createAction(
    UPDATE_ACCOUNT_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateAccountCodeErrorAction = createAction(
    UPDATE_ACCOUNT_CODE_ERROR,
    props<ApplicationError>());

export const removeAccountCodeAction = createAction(
    REMOVE_ACCOUNT_CODE,
    props<AccountCode>());

export const removeAccountCodeSuccessAction = createAction(
    REMOVE_ACCOUNT_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeAccountCodeErrorAction = createAction(
    REMOVE_ACCOUNT_CODE_ERROR,
    props<ApplicationError>());

