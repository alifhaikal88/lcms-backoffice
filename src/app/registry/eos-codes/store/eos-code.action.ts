import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {EosCode, EosCodeResult} from '@app/shared/models/eos-code.model';

export const FIND_PAGED_EOS_CODES = '[EosCode] Find Paged Eos Codes';
export const FIND_PAGED_EOS_CODES_SUCCESS = '[EosCode] Find Paged Eos Codes Success';
export const FIND_PAGED_EOS_CODES_ERROR = '[EosCode] Find Paged Eos Codes Error';
export const LOOKUP_EOS_CODES = '[EosCode] Lookup Eos Codes';
export const LOOKUP_EOS_CODES_SUCCESS = '[EosCode] Lookup Eos Codes Success';
export const LOOKUP_EOS_CODES_ERROR = '[EosCode] Lookup Eos Codes Error';
export const FIND_EOS_CODE_BY_CODE = '[EosCode] Find Eos Code By Code';
export const FIND_EOS_CODE_BY_CODE_SUCCESS = '[EosCode] Find Eos Code By Code Success';
export const FIND_EOS_CODE_BY_CODE_ERROR = '[EosCode] Find Eos Code By Code Error';
export const SAVE_EOS_CODE = '[EosCode] Save Eos Code';
export const SAVE_EOS_CODE_SUCCESS = '[EosCode] Save Eos Code Success';
export const SAVE_EOS_CODE_ERROR = '[EosCode] Save Eos Code Error';
export const UPDATE_EOS_CODE = '[EosCode] Update Eos Code';
export const UPDATE_EOS_CODE_SUCCESS = '[EosCode] Update Eos Code Success';
export const UPDATE_EOS_CODE_ERROR = '[EosCode] Update Eos Code Error';
export const REMOVE_EOS_CODE = '[EosCode] Remove Eos Code';
export const REMOVE_EOS_CODE_SUCCESS = '[EosCode] Remove Eos Code Success';
export const REMOVE_EOS_CODE_ERROR = '[EosCode] Remove Eos Code Error';


export const findPagedEosCodesAction = createAction(
    FIND_PAGED_EOS_CODES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedEosCodesSuccessAction = createAction(
    FIND_PAGED_EOS_CODES_SUCCESS,
    props<EosCodeResult>());

export const findPagedEosCodesErrorAction = createAction(
    FIND_PAGED_EOS_CODES_ERROR,
    props<ApplicationError>());


export const lookupEosCodesAction = createAction(
    LOOKUP_EOS_CODES,
    props<{ filter: string }>());

export const lookupEosCodesSuccessAction = createAction(
    LOOKUP_EOS_CODES_SUCCESS,
    props<{ choices: EosCode[] }>());

export const lookupEosCodesErrorAction = createAction(
    LOOKUP_EOS_CODES_ERROR,
    props<ApplicationError>());

export const findEosCodeByCodeAction = createAction(
    FIND_EOS_CODE_BY_CODE,
    props<{ id: number }>());

export const findEosCodeByCodeSuccessAction = createAction(
    FIND_EOS_CODE_BY_CODE_SUCCESS,
    props<EosCode>());

export const findEosCodeByCodeErrorAction = createAction(
    FIND_EOS_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveEosCodeAction = createAction(
    SAVE_EOS_CODE,
    props<EosCode>());

export const saveEosCodeSuccessAction = createAction(
    SAVE_EOS_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveEosCodeErrorAction = createAction(
    SAVE_EOS_CODE_ERROR,
    props<ApplicationError>());

export const updateEosCodeAction = createAction(
    UPDATE_EOS_CODE,
    props<EosCode>());

export const updateEosCodeSuccessAction = createAction(
    UPDATE_EOS_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateEosCodeErrorAction = createAction(
    UPDATE_EOS_CODE_ERROR,
    props<ApplicationError>());

export const removeEosCodeAction = createAction(
    REMOVE_EOS_CODE,
    props<EosCode>());

export const removeEosCodeSuccessAction = createAction(
    REMOVE_EOS_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeEosCodeErrorAction = createAction(
    REMOVE_EOS_CODE_ERROR,
    props<ApplicationError>());

