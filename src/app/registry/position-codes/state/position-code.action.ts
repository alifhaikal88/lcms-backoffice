import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {PositionCode, PositionCodeResult} from '@app/shared/models/position-code.model';

export const FIND_PAGED_POSITION_CODES = '[PositionCode] Find Paged Position Codes';
export const FIND_PAGED_POSITION_CODES_SUCCESS = '[PositionCode] Find Paged Position Codes Success';
export const FIND_PAGED_POSITION_CODES_ERROR = '[PositionCode] Find Paged Position Codes Error';
export const FIND_POSITION_CODES = '[PositionCode] Find Position Codes';
export const FIND_POSITION_CODES_SUCCESS = '[PositionCode] Find Position Codes Success';
export const FIND_POSITION_CODES_ERROR = '[PositionCode] Find Position Codes Error';
export const FIND_POSITION_CODE_BY_CODE = '[PositionCode] Find Position Code By Code';
export const FIND_POSITION_CODE_BY_CODE_SUCCESS = '[PositionCode] Find Position Code By Code Success';
export const FIND_POSITION_CODE_BY_CODE_ERROR = '[PositionCode] Find Position Code By Code Error';
export const SAVE_POSITION_CODE = '[PositionCode] Save Position Code';
export const SAVE_POSITION_CODE_SUCCESS = '[PositionCode] Save Position Code Success';
export const SAVE_POSITION_CODE_ERROR = '[PositionCode] Save Position Code Error';
export const UPDATE_POSITION_CODE = '[PositionCode] Update Position Code';
export const UPDATE_POSITION_CODE_SUCCESS = '[PositionCode] Update Position Code Success';
export const UPDATE_POSITION_CODE_ERROR = '[PositionCode] Update Position Code Error';
export const REMOVE_POSITION_CODE = '[PositionCode] Remove Position Code';
export const REMOVE_POSITION_CODE_SUCCESS = '[PositionCode] Remove Position Code Success';
export const REMOVE_POSITION_CODE_ERROR = '[PositionCode] Remove Position Code Error';


export const findPagedPositionCodesAction = createAction(
    FIND_PAGED_POSITION_CODES,
    props<{ filter: string, page: number }>());

export const findPagedPositionCodesSuccessAction = createAction(
    FIND_PAGED_POSITION_CODES_SUCCESS,
    props<PositionCodeResult>());

export const findPagedPositionCodesErrorAction = createAction(
    FIND_PAGED_POSITION_CODES_ERROR,
    props<ApplicationError>());


export const findPositionCodesAction = createAction(
    FIND_POSITION_CODES,
    props<{ filter: string }>());

export const findPositionCodesSuccessAction = createAction(
    FIND_POSITION_CODES_SUCCESS,
    props<{ positionCodes: PositionCode[] }>());

export const findPositionCodesErrorAction = createAction(
    FIND_POSITION_CODES_ERROR,
    props<ApplicationError>());

export const findPositionCodeByCodeAction = createAction(
    FIND_POSITION_CODE_BY_CODE,
    props<{ id: number }>());

export const findPositionCodeByCodeSuccessAction = createAction(
    FIND_POSITION_CODE_BY_CODE_SUCCESS,
    props<PositionCode>());

export const findPositionCodeByCodeErrorAction = createAction(
    FIND_POSITION_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const savePositionCodeAction = createAction(
    SAVE_POSITION_CODE,
    props<PositionCode>());

export const savePositionCodeSuccessAction = createAction(
    SAVE_POSITION_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const savePositionCodeErrorAction = createAction(
    SAVE_POSITION_CODE_ERROR,
    props<ApplicationError>());

export const updatePositionCodeAction = createAction(
    UPDATE_POSITION_CODE,
    props<PositionCode>());

export const updatePositionCodeSuccessAction = createAction(
    UPDATE_POSITION_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updatePositionCodeErrorAction = createAction(
    UPDATE_POSITION_CODE_ERROR,
    props<ApplicationError>());

export const removePositionCodeAction = createAction(
    REMOVE_POSITION_CODE,
    props<PositionCode>());

export const removePositionCodeSuccessAction = createAction(
    REMOVE_POSITION_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removePositionCodeErrorAction = createAction(
    REMOVE_POSITION_CODE_ERROR,
    props<ApplicationError>());

