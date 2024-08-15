import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {RevisionCode, RevisionCodeResult} from '@app/shared/models/revision-code.model';

export const FIND_PAGED_DORMANT_CODES = '[RevisionCode] Find Paged Dormant Codes';
export const FIND_PAGED_DORMANT_CODES_SUCCESS = '[RevisionCode] Find Paged Dormant Codes Success';
export const FIND_PAGED_DORMANT_CODES_ERROR = '[RevisionCode] Find Paged Dormant Codes Error';
export const LOOKUP_DORMANT_CODES = '[RevisionCode] Lookup Dormant Codes';
export const LOOKUP_DORMANT_CODES_SUCCESS = '[RevisionCode] Lookup Dormant Codes Success';
export const LOOKUP_DORMANT_CODES_ERROR = '[RevisionCode] Lookup Dormant Codes Error';
export const FIND_DORMANT_CODE_BY_CODE = '[RevisionCode] Find Dormant Code By Code';
export const FIND_DORMANT_CODE_BY_CODE_SUCCESS = '[RevisionCode] Find Dormant Code By Code Success';
export const FIND_DORMANT_CODE_BY_CODE_ERROR = '[RevisionCode] Find Dormant Code By Code Error';
export const SAVE_DORMANT_CODE = '[RevisionCode] Save Dormant Code';
export const SAVE_DORMANT_CODE_SUCCESS = '[RevisionCode] Save Dormant Code Success';
export const SAVE_DORMANT_CODE_ERROR = '[RevisionCode] Save Dormant Code Error';
export const UPDATE_DORMANT_CODE = '[RevisionCode] Update Dormant Code';
export const UPDATE_DORMANT_CODE_SUCCESS = '[RevisionCode] Update Dormant Code Success';
export const UPDATE_DORMANT_CODE_ERROR = '[RevisionCode] Update Dormant Code Error';
export const REMOVE_DORMANT_CODE = '[RevisionCode] Remove Dormant Code';
export const REMOVE_DORMANT_CODE_SUCCESS = '[RevisionCode] Remove Dormant Code Success';
export const REMOVE_DORMANT_CODE_ERROR = '[RevisionCode] Remove Dormant Code Error';


export const findPagedRevisionCodesAction = createAction(
    FIND_PAGED_DORMANT_CODES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedRevisionCodesSuccessAction = createAction(
    FIND_PAGED_DORMANT_CODES_SUCCESS,
    props<RevisionCodeResult>());

export const findPagedRevisionCodesErrorAction = createAction(
    FIND_PAGED_DORMANT_CODES_ERROR,
    props<ApplicationError>());


export const lookupRevisionCodesAction = createAction(
    LOOKUP_DORMANT_CODES,
    props<{ filter: string }>());

export const lookupRevisionCodesSuccessAction = createAction(
    LOOKUP_DORMANT_CODES_SUCCESS,
    props<{ choices: RevisionCode[] }>());

export const lookupRevisionCodesErrorAction = createAction(
    LOOKUP_DORMANT_CODES_ERROR,
    props<ApplicationError>());

export const findRevisionCodeByCodeAction = createAction(
    FIND_DORMANT_CODE_BY_CODE,
    props<{ id: number }>());

export const findRevisionCodeByCodeSuccessAction = createAction(
    FIND_DORMANT_CODE_BY_CODE_SUCCESS,
    props<RevisionCode>());

export const findRevisionCodeByCodeErrorAction = createAction(
    FIND_DORMANT_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveRevisionCodeAction = createAction(
    SAVE_DORMANT_CODE,
    props<RevisionCode>());

export const saveRevisionCodeSuccessAction = createAction(
    SAVE_DORMANT_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveRevisionCodeErrorAction = createAction(
    SAVE_DORMANT_CODE_ERROR,
    props<ApplicationError>());

export const updateRevisionCodeAction = createAction(
    UPDATE_DORMANT_CODE,
    props<RevisionCode>());

export const updateRevisionCodeSuccessAction = createAction(
    UPDATE_DORMANT_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateRevisionCodeErrorAction = createAction(
    UPDATE_DORMANT_CODE_ERROR,
    props<ApplicationError>());

export const removeRevisionCodeAction = createAction(
    REMOVE_DORMANT_CODE,
    props<RevisionCode>());

export const removeRevisionCodeSuccessAction = createAction(
    REMOVE_DORMANT_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeRevisionCodeErrorAction = createAction(
    REMOVE_DORMANT_CODE_ERROR,
    props<ApplicationError>());

