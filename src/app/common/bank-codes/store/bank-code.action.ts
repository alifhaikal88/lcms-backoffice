import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {BankCode, BankCodeResult} from '@app/shared/models/bank-code.model';

export const FIND_PAGED_BANK_CODES = '[BankCode] Find Paged Bank Codes';
export const FIND_PAGED_BANK_CODES_SUCCESS = '[BankCode] Find Paged Bank Codes Success';
export const FIND_PAGED_BANK_CODES_ERROR = '[BankCode] Find Paged Bank Codes Error';
export const LOOKUP_BANK_CODES = '[BankCode] Lookup Bank Codes';
export const LOOKUP_BANK_CODES_SUCCESS = '[BankCode] Lookup Bank Codes Success';
export const LOOKUP_BANK_CODES_ERROR = '[BankCode] Lookup Bank Codes Error';
export const FIND_BANK_CODE_BY_CODE = '[BankCode] Find Bank Code By Code';
export const FIND_BANK_CODE_BY_CODE_SUCCESS = '[BankCode] Find Bank Code By Code Success';
export const FIND_BANK_CODE_BY_CODE_ERROR = '[BankCode] Find Bank Code By Code Error';
export const SAVE_BANK_CODE = '[BankCode] Save Bank Code';
export const SAVE_BANK_CODE_SUCCESS = '[BankCode] Save Bank Code Success';
export const SAVE_BANK_CODE_ERROR = '[BankCode] Save Bank Code Error';
export const UPDATE_BANK_CODE = '[BankCode] Update Bank Code';
export const UPDATE_BANK_CODE_SUCCESS = '[BankCode] Update Bank Code Success';
export const UPDATE_BANK_CODE_ERROR = '[BankCode] Update Bank Code Error';
export const REMOVE_BANK_CODE = '[BankCode] Remove Bank Code';
export const REMOVE_BANK_CODE_SUCCESS = '[BankCode] Remove Bank Code Success';
export const REMOVE_BANK_CODE_ERROR = '[BankCode] Remove Bank Code Error';


export const findPagedBankCodesAction = createAction(
    FIND_PAGED_BANK_CODES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedBankCodesSuccessAction = createAction(
    FIND_PAGED_BANK_CODES_SUCCESS,
    props<BankCodeResult>());

export const findPagedBankCodesErrorAction = createAction(
    FIND_PAGED_BANK_CODES_ERROR,
    props<ApplicationError>());


export const lookupBankCodesAction = createAction(
    LOOKUP_BANK_CODES,
    props<{ filter: string }>());

export const lookupBankCodesSuccessAction = createAction(
    LOOKUP_BANK_CODES_SUCCESS,
    props<{ choices: BankCode[] }>());

export const lookupBankCodesErrorAction = createAction(
    LOOKUP_BANK_CODES_ERROR,
    props<ApplicationError>());

export const findBankCodeByCodeAction = createAction(
    FIND_BANK_CODE_BY_CODE,
    props<{ code: string }>());

export const findBankCodeByCodeSuccessAction = createAction(
    FIND_BANK_CODE_BY_CODE_SUCCESS,
    props<BankCode>());

export const findBankCodeByCodeErrorAction = createAction(
    FIND_BANK_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveBankCodeAction = createAction(
    SAVE_BANK_CODE,
    props<BankCode>());

export const saveBankCodeSuccessAction = createAction(
    SAVE_BANK_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveBankCodeErrorAction = createAction(
    SAVE_BANK_CODE_ERROR,
    props<ApplicationError>());

export const updateBankCodeAction = createAction(
    UPDATE_BANK_CODE,
    props<BankCode>());

export const updateBankCodeSuccessAction = createAction(
    UPDATE_BANK_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateBankCodeErrorAction = createAction(
    UPDATE_BANK_CODE_ERROR,
    props<ApplicationError>());

export const removeBankCodeAction = createAction(
    REMOVE_BANK_CODE,
    props<BankCode>());

export const removeBankCodeSuccessAction = createAction(
    REMOVE_BANK_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeBankCodeErrorAction = createAction(
    REMOVE_BANK_CODE_ERROR,
    props<ApplicationError>());

