import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {DormantCode, DormantCodeResult} from '@app/shared/models/dormant-code.model';

export const FIND_PAGED_DORMANT_CODES = '[DormantCode] Find Paged Dormant Codes';
export const FIND_PAGED_DORMANT_CODES_SUCCESS = '[DormantCode] Find Paged Dormant Codes Success';
export const FIND_PAGED_DORMANT_CODES_ERROR = '[DormantCode] Find Paged Dormant Codes Error';
export const LOOKUP_DORMANT_CODES = '[DormantCode] Lookup Dormant Codes';
export const LOOKUP_DORMANT_CODES_SUCCESS = '[DormantCode] Lookup Dormant Codes Success';
export const LOOKUP_DORMANT_CODES_ERROR = '[DormantCode] Lookup Dormant Codes Error';
export const FIND_DORMANT_CODE_BY_CODE = '[DormantCode] Find Dormant Code By Code';
export const FIND_DORMANT_CODE_BY_CODE_SUCCESS = '[DormantCode] Find Dormant Code By Code Success';
export const FIND_DORMANT_CODE_BY_CODE_ERROR = '[DormantCode] Find Dormant Code By Code Error';
export const SAVE_DORMANT_CODE = '[DormantCode] Save Dormant Code';
export const SAVE_DORMANT_CODE_SUCCESS = '[DormantCode] Save Dormant Code Success';
export const SAVE_DORMANT_CODE_ERROR = '[DormantCode] Save Dormant Code Error';
export const UPDATE_DORMANT_CODE = '[DormantCode] Update Dormant Code';
export const UPDATE_DORMANT_CODE_SUCCESS = '[DormantCode] Update Dormant Code Success';
export const UPDATE_DORMANT_CODE_ERROR = '[DormantCode] Update Dormant Code Error';
export const REMOVE_DORMANT_CODE = '[DormantCode] Remove Dormant Code';
export const REMOVE_DORMANT_CODE_SUCCESS = '[DormantCode] Remove Dormant Code Success';
export const REMOVE_DORMANT_CODE_ERROR = '[DormantCode] Remove Dormant Code Error';


export const findPagedDormantCodesAction = createAction(
    FIND_PAGED_DORMANT_CODES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedDormantCodesSuccessAction = createAction(
    FIND_PAGED_DORMANT_CODES_SUCCESS,
    props<DormantCodeResult>());

export const findPagedDormantCodesErrorAction = createAction(
    FIND_PAGED_DORMANT_CODES_ERROR,
    props<ApplicationError>());


export const lookupDormantCodesAction = createAction(
    LOOKUP_DORMANT_CODES,
    props<{ filter: string }>());

export const lookupDormantCodesSuccessAction = createAction(
    LOOKUP_DORMANT_CODES_SUCCESS,
    props<{ dormantCodes: DormantCode[] }>());

export const lookupDormantCodesErrorAction = createAction(
    LOOKUP_DORMANT_CODES_ERROR,
    props<ApplicationError>());

export const findDormantCodeByCodeAction = createAction(
    FIND_DORMANT_CODE_BY_CODE,
    props<{ id: number }>());

export const findDormantCodeByCodeSuccessAction = createAction(
    FIND_DORMANT_CODE_BY_CODE_SUCCESS,
    props<DormantCode>());

export const findDormantCodeByCodeErrorAction = createAction(
    FIND_DORMANT_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveDormantCodeAction = createAction(
    SAVE_DORMANT_CODE,
    props<DormantCode>());

export const saveDormantCodeSuccessAction = createAction(
    SAVE_DORMANT_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveDormantCodeErrorAction = createAction(
    SAVE_DORMANT_CODE_ERROR,
    props<ApplicationError>());

export const updateDormantCodeAction = createAction(
    UPDATE_DORMANT_CODE,
    props<DormantCode>());

export const updateDormantCodeSuccessAction = createAction(
    UPDATE_DORMANT_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateDormantCodeErrorAction = createAction(
    UPDATE_DORMANT_CODE_ERROR,
    props<ApplicationError>());

export const removeDormantCodeAction = createAction(
    REMOVE_DORMANT_CODE,
    props<DormantCode>());

export const removeDormantCodeSuccessAction = createAction(
    REMOVE_DORMANT_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeDormantCodeErrorAction = createAction(
    REMOVE_DORMANT_CODE_ERROR,
    props<ApplicationError>());

