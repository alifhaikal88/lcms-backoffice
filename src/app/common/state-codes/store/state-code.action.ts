import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {StateCode, StateCodeResult} from '@app/shared/models/state-code.model';

export const FIND_PAGED_STATE_CODES = '[StateCode] Find Paged State Codes';
export const FIND_PAGED_STATE_CODES_SUCCESS = '[StateCode] Find Paged State Codes Success';
export const FIND_PAGED_STATE_CODES_ERROR = '[StateCode] Find Paged State Codes Error';
export const LOOKUP_STATE_CODES = '[StateCode] Lookup State Codes';
export const LOOKUP_STATE_CODES_SUCCESS = '[StateCode] Lookup State Codes Success';
export const LOOKUP_STATE_CODES_ERROR = '[StateCode] Lookup State Codes Error';
export const FIND_STATE_CODE_BY_CODE = '[StateCode] Find State Code By Code';
export const FIND_STATE_CODE_BY_CODE_SUCCESS = '[StateCode] Find State Code By Code Success';
export const FIND_STATE_CODE_BY_CODE_ERROR = '[StateCode] Find State Code By Code Error';
export const SAVE_STATE_CODE = '[StateCode] Save State Code';
export const SAVE_STATE_CODE_SUCCESS = '[StateCode] Save State Code Success';
export const SAVE_STATE_CODE_ERROR = '[StateCode] Save State Code Error';
export const UPDATE_STATE_CODE = '[StateCode] Update State Code';
export const UPDATE_STATE_CODE_SUCCESS = '[StateCode] Update State Code Success';
export const UPDATE_STATE_CODE_ERROR = '[StateCode] Update State Code Error';
export const REMOVE_STATE_CODE = '[StateCode] Remove State Code';
export const REMOVE_STATE_CODE_SUCCESS = '[StateCode] Remove State Code Success';
export const REMOVE_STATE_CODE_ERROR = '[StateCode] Remove State Code Error';


export const findPagedStateCodesAction = createAction(
    FIND_PAGED_STATE_CODES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedStateCodesSuccessAction = createAction(
    FIND_PAGED_STATE_CODES_SUCCESS,
    props<StateCodeResult>());

export const findPagedStateCodesErrorAction = createAction(
    FIND_PAGED_STATE_CODES_ERROR,
    props<ApplicationError>());


export const lookupStateCodesAction = createAction(
    LOOKUP_STATE_CODES,
    props<{ filter: string }>());

export const lookupStateCodesSuccessAction = createAction(
    LOOKUP_STATE_CODES_SUCCESS,
    props<{ choices: StateCode[] }>());

export const lookupStateCodesErrorAction = createAction(
    LOOKUP_STATE_CODES_ERROR,
    props<ApplicationError>());

export const findStateCodeByCodeAction = createAction(
    FIND_STATE_CODE_BY_CODE,
    props<{ id: number }>());

export const findStateCodeByCodeSuccessAction = createAction(
    FIND_STATE_CODE_BY_CODE_SUCCESS,
    props<StateCode>());

export const findStateCodeByCodeErrorAction = createAction(
    FIND_STATE_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveStateCodeAction = createAction(
    SAVE_STATE_CODE,
    props<StateCode>());

export const saveStateCodeSuccessAction = createAction(
    SAVE_STATE_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveStateCodeErrorAction = createAction(
    SAVE_STATE_CODE_ERROR,
    props<ApplicationError>());

export const updateStateCodeAction = createAction(
    UPDATE_STATE_CODE,
    props<StateCode>());

export const updateStateCodeSuccessAction = createAction(
    UPDATE_STATE_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateStateCodeErrorAction = createAction(
    UPDATE_STATE_CODE_ERROR,
    props<ApplicationError>());

export const removeStateCodeAction = createAction(
    REMOVE_STATE_CODE,
    props<StateCode>());

export const removeStateCodeSuccessAction = createAction(
    REMOVE_STATE_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeStateCodeErrorAction = createAction(
    REMOVE_STATE_CODE_ERROR,
    props<ApplicationError>());

