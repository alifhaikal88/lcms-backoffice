import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {EscalationCode, EscalationCodeResult} from '@app/shared/models/escalation-code.model';

export const FIND_PAGED_ESCALATION_CODES = '[EscalationCode] Find Paged Escalation Codes';
export const FIND_PAGED_ESCALATION_CODES_SUCCESS = '[EscalationCode] Find Paged Escalation Codes Success';
export const FIND_PAGED_ESCALATION_CODES_ERROR = '[EscalationCode] Find Paged Escalation Codes Error';
export const LOOKUP_ESCALATION_CODES = '[EscalationCode] Lookup Escalation Codes';
export const LOOKUP_ESCALATION_CODES_SUCCESS = '[EscalationCode] Lookup Escalation Codes Success';
export const LOOKUP_ESCALATION_CODES_ERROR = '[EscalationCode] Lookup Escalation Codes Error';
export const FIND_ESCALATION_CODE_BY_CODE = '[EscalationCode] Find Escalation Code By Code';
export const FIND_ESCALATION_CODE_BY_CODE_SUCCESS = '[EscalationCode] Find Escalation Code By Code Success';
export const FIND_ESCALATION_CODE_BY_CODE_ERROR = '[EscalationCode] Find Escalation Code By Code Error';
export const SAVE_ESCALATION_CODE = '[EscalationCode] Save Escalation Code';
export const SAVE_ESCALATION_CODE_SUCCESS = '[EscalationCode] Save Escalation Code Success';
export const SAVE_ESCALATION_CODE_ERROR = '[EscalationCode] Save Escalation Code Error';
export const UPDATE_ESCALATION_CODE = '[EscalationCode] Update Escalation Code';
export const UPDATE_ESCALATION_CODE_SUCCESS = '[EscalationCode] Update Escalation Code Success';
export const UPDATE_ESCALATION_CODE_ERROR = '[EscalationCode] Update Escalation Code Error';
export const REMOVE_ESCALATION_CODE = '[EscalationCode] Remove Escalation Code';
export const REMOVE_ESCALATION_CODE_SUCCESS = '[EscalationCode] Remove Escalation Code Success';
export const REMOVE_ESCALATION_CODE_ERROR = '[EscalationCode] Remove Escalation Code Error';


export const findPagedEscalationCodesAction = createAction(
    FIND_PAGED_ESCALATION_CODES,
    props<{ filter: string, limit:number, page: number }>());

export const findPagedEscalationCodesSuccessAction = createAction(
    FIND_PAGED_ESCALATION_CODES_SUCCESS,
    props<EscalationCodeResult>());

export const findPagedEscalationCodesErrorAction = createAction(
    FIND_PAGED_ESCALATION_CODES_ERROR,
    props<ApplicationError>());


export const lookupEscalationCodesAction = createAction(
    LOOKUP_ESCALATION_CODES,
    props<{ filter: string }>());

export const lookupEscalationCodesSuccessAction = createAction(
    LOOKUP_ESCALATION_CODES_SUCCESS,
    props<{ choices: EscalationCode[] }>());

export const lookupEscalationCodesErrorAction = createAction(
    LOOKUP_ESCALATION_CODES_ERROR,
    props<ApplicationError>());

export const findEscalationCodeByCodeAction = createAction(
    FIND_ESCALATION_CODE_BY_CODE,
    props<{ id: number }>());

export const findEscalationCodeByCodeSuccessAction = createAction(
    FIND_ESCALATION_CODE_BY_CODE_SUCCESS,
    props<EscalationCode>());

export const findEscalationCodeByCodeErrorAction = createAction(
    FIND_ESCALATION_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveEscalationCodeAction = createAction(
    SAVE_ESCALATION_CODE,
    props<EscalationCode>());

export const saveEscalationCodeSuccessAction = createAction(
    SAVE_ESCALATION_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveEscalationCodeErrorAction = createAction(
    SAVE_ESCALATION_CODE_ERROR,
    props<ApplicationError>());

export const updateEscalationCodeAction = createAction(
    UPDATE_ESCALATION_CODE,
    props<EscalationCode>());

export const updateEscalationCodeSuccessAction = createAction(
    UPDATE_ESCALATION_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateEscalationCodeErrorAction = createAction(
    UPDATE_ESCALATION_CODE_ERROR,
    props<ApplicationError>());

export const removeEscalationCodeAction = createAction(
    REMOVE_ESCALATION_CODE,
    props<EscalationCode>());

export const removeEscalationCodeSuccessAction = createAction(
    REMOVE_ESCALATION_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeEscalationCodeErrorAction = createAction(
    REMOVE_ESCALATION_CODE_ERROR,
    props<ApplicationError>());

