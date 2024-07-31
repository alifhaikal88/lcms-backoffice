import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {UnitCode, UnitCodeResult} from '@app/shared/models/unit-code.model';

export const FIND_PAGED_UNIT_CODES = '[UnitCode] Find Paged Unit Codes';
export const FIND_PAGED_UNIT_CODES_SUCCESS = '[UnitCode] Find Paged Unit Codes Success';
export const FIND_PAGED_UNIT_CODES_ERROR = '[UnitCode] Find Paged Unit Codes Error';
export const FIND_UNIT_CODES = '[UnitCode] Find Unit Codes';
export const FIND_UNIT_CODES_SUCCESS = '[UnitCode] Find Unit Codes Success';
export const FIND_UNIT_CODES_ERROR = '[UnitCode] Find Unit Codes Error';
export const FIND_UNIT_CODE_BY_CODE = '[UnitCode] Find Unit Code By Code';
export const FIND_UNIT_CODE_BY_CODE_SUCCESS = '[UnitCode] Find Unit Code By Code Success';
export const FIND_UNIT_CODE_BY_CODE_ERROR = '[UnitCode] Find Unit Code By Code Error';
export const SAVE_UNIT_CODE = '[UnitCode] Save Unit Code';
export const SAVE_UNIT_CODE_SUCCESS = '[UnitCode] Save Unit Code Success';
export const SAVE_UNIT_CODE_ERROR = '[UnitCode] Save Unit Code Error';
export const UPDATE_UNIT_CODE = '[UnitCode] Update Unit Code';
export const UPDATE_UNIT_CODE_SUCCESS = '[UnitCode] Update Unit Code Success';
export const UPDATE_UNIT_CODE_ERROR = '[UnitCode] Update Unit Code Error';
export const REMOVE_UNIT_CODE = '[UnitCode] Remove Unit Code';
export const REMOVE_UNIT_CODE_SUCCESS = '[UnitCode] Remove Unit Code Success';
export const REMOVE_UNIT_CODE_ERROR = '[UnitCode] Remove Unit Code Error';


export const findPagedUnitCodesAction = createAction(
    FIND_PAGED_UNIT_CODES,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedUnitCodesSuccessAction = createAction(
    FIND_PAGED_UNIT_CODES_SUCCESS,
    props<UnitCodeResult>());

export const findPagedUnitCodesErrorAction = createAction(
    FIND_PAGED_UNIT_CODES_ERROR,
    props<ApplicationError>());


export const findUnitCodesAction = createAction(
    FIND_UNIT_CODES,
    props<{ filter: string }>());

export const findUnitCodesSuccessAction = createAction(
    FIND_UNIT_CODES_SUCCESS,
    props<{ unitCodes: UnitCode[] }>());

export const findUnitCodesErrorAction = createAction(
    FIND_UNIT_CODES_ERROR,
    props<ApplicationError>());

export const findUnitCodeByCodeAction = createAction(
    FIND_UNIT_CODE_BY_CODE,
    props<{ id: number }>());

export const findUnitCodeByCodeSuccessAction = createAction(
    FIND_UNIT_CODE_BY_CODE_SUCCESS,
    props<UnitCode>());

export const findUnitCodeByCodeErrorAction = createAction(
    FIND_UNIT_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveUnitCodeAction = createAction(
    SAVE_UNIT_CODE,
    props<UnitCode>());

export const saveUnitCodeSuccessAction = createAction(
    SAVE_UNIT_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveUnitCodeErrorAction = createAction(
    SAVE_UNIT_CODE_ERROR,
    props<ApplicationError>());

export const updateUnitCodeAction = createAction(
    UPDATE_UNIT_CODE,
    props<UnitCode>());

export const updateUnitCodeSuccessAction = createAction(
    UPDATE_UNIT_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateUnitCodeErrorAction = createAction(
    UPDATE_UNIT_CODE_ERROR,
    props<ApplicationError>());

export const removeUnitCodeAction = createAction(
    REMOVE_UNIT_CODE,
    props<UnitCode>());

export const removeUnitCodeSuccessAction = createAction(
    REMOVE_UNIT_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeUnitCodeErrorAction = createAction(
    REMOVE_UNIT_CODE_ERROR,
    props<ApplicationError>());

