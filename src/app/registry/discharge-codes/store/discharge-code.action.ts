import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {DischargeCode, DischargeCodeResult} from '@app/shared/models/discharge-code.model';

export const FIND_PAGED_DISCHARGE_CODES = '[DischargeCode] Find Paged Eligibility Codes';
export const FIND_PAGED_DISCHARGE_CODES_SUCCESS = '[DischargeCode] Find Paged Eligibility Codes Success';
export const FIND_PAGED_DISCHARGE_CODES_ERROR = '[DischargeCode] Find Paged Eligibility Codes Error';
export const LOOKUP_DISCHARGE_CODES = '[DischargeCode] Lookup Eligibility Codes';
export const LOOKUP_DISCHARGE_CODES_SUCCESS = '[DischargeCode] Lookup Eligibility Codes Success';
export const LOOKUP_DISCHARGE_CODES_ERROR = '[DischargeCode] Lookup Eligibility Codes Error';
export const FIND_DISCHARGE_CODE_BY_CODE = '[DischargeCode] Find Eligibility Code By Code';
export const FIND_DISCHARGE_CODE_BY_CODE_SUCCESS = '[DischargeCode] Find Eligibility Code By Code Success';
export const FIND_DISCHARGE_CODE_BY_CODE_ERROR = '[DischargeCode] Find Eligibility Code By Code Error';
export const SAVE_DISCHARGE_CODE = '[DischargeCode] Save Eligibility Code';
export const SAVE_DISCHARGE_CODE_SUCCESS = '[DischargeCode] Save Eligibility Code Success';
export const SAVE_DISCHARGE_CODE_ERROR = '[DischargeCode] Save Eligibility Code Error';
export const UPDATE_DISCHARGE_CODE = '[DischargeCode] Update Eligibility Code';
export const UPDATE_DISCHARGE_CODE_SUCCESS = '[DischargeCode] Update Eligibility Code Success';
export const UPDATE_DISCHARGE_CODE_ERROR = '[DischargeCode] Update Eligibility Code Error';
export const REMOVE_DISCHARGE_CODE = '[DischargeCode] Remove Eligibility Code';
export const REMOVE_DISCHARGE_CODE_SUCCESS = '[DischargeCode] Remove Eligibility Code Success';
export const REMOVE_DISCHARGE_CODE_ERROR = '[DischargeCode] Remove Eligibility Code Error';


export const findPagedDischargeCodesAction = createAction(
    FIND_PAGED_DISCHARGE_CODES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedDischargeCodesSuccessAction = createAction(
    FIND_PAGED_DISCHARGE_CODES_SUCCESS,
    props<DischargeCodeResult>());

export const findPagedDischargeCodesErrorAction = createAction(
    FIND_PAGED_DISCHARGE_CODES_ERROR,
    props<ApplicationError>());


export const lookupDischargeCodesAction = createAction(
    LOOKUP_DISCHARGE_CODES,
    props<{ filter: string }>());

export const lookupDischargeCodesSuccessAction = createAction(
    LOOKUP_DISCHARGE_CODES_SUCCESS,
    props<{ choices: DischargeCode[] }>());

export const lookupDischargeCodesErrorAction = createAction(
    LOOKUP_DISCHARGE_CODES_ERROR,
    props<ApplicationError>());

export const findDischargeCodeByCodeAction = createAction(
    FIND_DISCHARGE_CODE_BY_CODE,
    props<{ id: number }>());

export const findDischargeCodeByCodeSuccessAction = createAction(
    FIND_DISCHARGE_CODE_BY_CODE_SUCCESS,
    props<DischargeCode>());

export const findDischargeCodeByCodeErrorAction = createAction(
    FIND_DISCHARGE_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveDischargeCodeAction = createAction(
    SAVE_DISCHARGE_CODE,
    props<DischargeCode>());

export const saveDischargeCodeSuccessAction = createAction(
    SAVE_DISCHARGE_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveDischargeCodeErrorAction = createAction(
    SAVE_DISCHARGE_CODE_ERROR,
    props<ApplicationError>());

export const updateDischargeCodeAction = createAction(
    UPDATE_DISCHARGE_CODE,
    props<DischargeCode>());

export const updateDischargeCodeSuccessAction = createAction(
    UPDATE_DISCHARGE_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateDischargeCodeErrorAction = createAction(
    UPDATE_DISCHARGE_CODE_ERROR,
    props<ApplicationError>());

export const removeDischargeCodeAction = createAction(
    REMOVE_DISCHARGE_CODE,
    props<DischargeCode>());

export const removeDischargeCodeSuccessAction = createAction(
    REMOVE_DISCHARGE_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeDischargeCodeErrorAction = createAction(
    REMOVE_DISCHARGE_CODE_ERROR,
    props<ApplicationError>());

