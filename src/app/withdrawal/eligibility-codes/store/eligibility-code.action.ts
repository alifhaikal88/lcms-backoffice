import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {EligibilityCode, EligibilityCodeResult} from '@app/shared/models/eligibility-code.model';

export const FIND_PAGED_ELIGIBILITY_CODES = '[EligibilityCode] Find Paged Eligibility Codes';
export const FIND_PAGED_ELIGIBILITY_CODES_SUCCESS = '[EligibilityCode] Find Paged Eligibility Codes Success';
export const FIND_PAGED_ELIGIBILITY_CODES_ERROR = '[EligibilityCode] Find Paged Eligibility Codes Error';
export const LOOKUP_ELIGIBILITY_CODES = '[EligibilityCode] Lookup Eligibility Codes';
export const LOOKUP_ELIGIBILITY_CODES_SUCCESS = '[EligibilityCode] Lookup Eligibility Codes Success';
export const LOOKUP_ELIGIBILITY_CODES_ERROR = '[EligibilityCode] Lookup Eligibility Codes Error';
export const FIND_ELIGIBILITY_CODE_BY_CODE = '[EligibilityCode] Find Eligibility Code By Code';
export const FIND_ELIGIBILITY_CODE_BY_CODE_SUCCESS = '[EligibilityCode] Find Eligibility Code By Code Success';
export const FIND_ELIGIBILITY_CODE_BY_CODE_ERROR = '[EligibilityCode] Find Eligibility Code By Code Error';
export const SAVE_ELIGIBILITY_CODE = '[EligibilityCode] Save Eligibility Code';
export const SAVE_ELIGIBILITY_CODE_SUCCESS = '[EligibilityCode] Save Eligibility Code Success';
export const SAVE_ELIGIBILITY_CODE_ERROR = '[EligibilityCode] Save Eligibility Code Error';
export const UPDATE_ELIGIBILITY_CODE = '[EligibilityCode] Update Eligibility Code';
export const UPDATE_ELIGIBILITY_CODE_SUCCESS = '[EligibilityCode] Update Eligibility Code Success';
export const UPDATE_ELIGIBILITY_CODE_ERROR = '[EligibilityCode] Update Eligibility Code Error';
export const REMOVE_ELIGIBILITY_CODE = '[EligibilityCode] Remove Eligibility Code';
export const REMOVE_ELIGIBILITY_CODE_SUCCESS = '[EligibilityCode] Remove Eligibility Code Success';
export const REMOVE_ELIGIBILITY_CODE_ERROR = '[EligibilityCode] Remove Eligibility Code Error';


export const findPagedEligibilityCodesAction = createAction(
    FIND_PAGED_ELIGIBILITY_CODES,
    props<{ filter: string, limit:number, page: number }>());

export const findPagedEligibilityCodesSuccessAction = createAction(
    FIND_PAGED_ELIGIBILITY_CODES_SUCCESS,
    props<EligibilityCodeResult>());

export const findPagedEligibilityCodesErrorAction = createAction(
    FIND_PAGED_ELIGIBILITY_CODES_ERROR,
    props<ApplicationError>());


export const lookupEligibilityCodesAction = createAction(
    LOOKUP_ELIGIBILITY_CODES,
    props<{ filter: string }>());

export const lookupEligibilityCodesSuccessAction = createAction(
    LOOKUP_ELIGIBILITY_CODES_SUCCESS,
    props<{ choices: EligibilityCode[] }>());

export const lookupEligibilityCodesErrorAction = createAction(
    LOOKUP_ELIGIBILITY_CODES_ERROR,
    props<ApplicationError>());

export const findEligibilityCodeByCodeAction = createAction(
    FIND_ELIGIBILITY_CODE_BY_CODE,
    props<{ id: number }>());

export const findEligibilityCodeByCodeSuccessAction = createAction(
    FIND_ELIGIBILITY_CODE_BY_CODE_SUCCESS,
    props<EligibilityCode>());

export const findEligibilityCodeByCodeErrorAction = createAction(
    FIND_ELIGIBILITY_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveEligibilityCodeAction = createAction(
    SAVE_ELIGIBILITY_CODE,
    props<EligibilityCode>());

export const saveEligibilityCodeSuccessAction = createAction(
    SAVE_ELIGIBILITY_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveEligibilityCodeErrorAction = createAction(
    SAVE_ELIGIBILITY_CODE_ERROR,
    props<ApplicationError>());

export const updateEligibilityCodeAction = createAction(
    UPDATE_ELIGIBILITY_CODE,
    props<EligibilityCode>());

export const updateEligibilityCodeSuccessAction = createAction(
    UPDATE_ELIGIBILITY_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateEligibilityCodeErrorAction = createAction(
    UPDATE_ELIGIBILITY_CODE_ERROR,
    props<ApplicationError>());

export const removeEligibilityCodeAction = createAction(
    REMOVE_ELIGIBILITY_CODE,
    props<EligibilityCode>());

export const removeEligibilityCodeSuccessAction = createAction(
    REMOVE_ELIGIBILITY_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeEligibilityCodeErrorAction = createAction(
    REMOVE_ELIGIBILITY_CODE_ERROR,
    props<ApplicationError>());

