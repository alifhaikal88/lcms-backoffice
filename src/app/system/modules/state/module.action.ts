import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Module, ModuleResult} from '@app/shared/models/module.model';

export const FIND_PAGED_STATE_CODES = '[Module] Find Paged State Codes';
export const FIND_PAGED_STATE_CODES_SUCCESS = '[Module] Find Paged State Codes Success';
export const FIND_PAGED_STATE_CODES_ERROR = '[Module] Find Paged State Codes Error';
export const FIND_STATE_CODES = '[Module] Find State Codes';
export const FIND_STATE_CODES_SUCCESS = '[Module] Find State Codes Success';
export const FIND_STATE_CODES_ERROR = '[Module] Find State Codes Error';
export const FIND_STATE_CODE_BY_CODE = '[Module] Find State Code By Code';
export const FIND_STATE_CODE_BY_CODE_SUCCESS = '[Module] Find State Code By Code Success';
export const FIND_STATE_CODE_BY_CODE_ERROR = '[Module] Find State Code By Code Error';
export const SAVE_STATE_CODE = '[Module] Save State Code';
export const SAVE_STATE_CODE_SUCCESS = '[Module] Save State Code Success';
export const SAVE_STATE_CODE_ERROR = '[Module] Save State Code Error';
export const UPDATE_STATE_CODE = '[Module] Update State Code';
export const UPDATE_STATE_CODE_SUCCESS = '[Module] Update State Code Success';
export const UPDATE_STATE_CODE_ERROR = '[Module] Update State Code Error';
export const REMOVE_STATE_CODE = '[Module] Remove State Code';
export const REMOVE_STATE_CODE_SUCCESS = '[Module] Remove State Code Success';
export const REMOVE_STATE_CODE_ERROR = '[Module] Remove State Code Error';


export const findPagedModulesAction = createAction(
    FIND_PAGED_STATE_CODES,
    props<{ filter: string, page: number }>());

export const findPagedModulesSuccessAction = createAction(
    FIND_PAGED_STATE_CODES_SUCCESS,
    props<ModuleResult>());

export const findPagedModulesErrorAction = createAction(
    FIND_PAGED_STATE_CODES_ERROR,
    props<ApplicationError>());


export const findModulesAction = createAction(
    FIND_STATE_CODES,
    props<{ filter: string }>());

export const findModulesSuccessAction = createAction(
    FIND_STATE_CODES_SUCCESS,
    props<{ modules: Module[] }>());

export const findModulesErrorAction = createAction(
    FIND_STATE_CODES_ERROR,
    props<ApplicationError>());

export const findModuleByCodeAction = createAction(
    FIND_STATE_CODE_BY_CODE,
    props<{ code: string }>());

export const findModuleByCodeSuccessAction = createAction(
    FIND_STATE_CODE_BY_CODE_SUCCESS,
    props<Module>());

export const findModuleByCodeErrorAction = createAction(
    FIND_STATE_CODE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveModuleAction = createAction(
    SAVE_STATE_CODE,
    props<Module>());

export const saveModuleSuccessAction = createAction(
    SAVE_STATE_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const saveModuleErrorAction = createAction(
    SAVE_STATE_CODE_ERROR,
    props<ApplicationError>());

export const updateModuleAction = createAction(
    UPDATE_STATE_CODE,
    props<Module>());

export const updateModuleSuccessAction = createAction(
    UPDATE_STATE_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const updateModuleErrorAction = createAction(
    UPDATE_STATE_CODE_ERROR,
    props<ApplicationError>());

export const removeModuleAction = createAction(
    REMOVE_STATE_CODE,
    props<Module>());

export const removeModuleSuccessAction = createAction(
    REMOVE_STATE_CODE_SUCCESS,
    props<ApplicationSuccess>());

export const removeModuleErrorAction = createAction(
    REMOVE_STATE_CODE_ERROR,
    props<ApplicationError>());

