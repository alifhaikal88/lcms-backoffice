import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Module, ModuleResult} from '@app/shared/models/module.model';

export const FIND_PAGED_MODULES = '[Module] Find Paged Modules';
export const FIND_PAGED_MODULES_SUCCESS = '[Module] Find Paged Modules Success';
export const FIND_PAGED_MODULES_ERROR = '[Module] Find Paged Modules Error';
export const FIND_MODULES = '[Module] Find Modules';
export const FIND_MODULES_SUCCESS = '[Module] Find Modules Success';
export const FIND_MODULES_ERROR = '[Module] Find Modules Error';
export const FIND_MODULE_BY_CODE = '[Module] Find Module By Code';
export const FIND_MODULE_BY_CODE_SUCCESS = '[Module] Find Module By Code Success';
export const FIND_MODULE_BY_CODE_ERROR = '[Module] Find Module By Code Error';
export const SAVE_MODULE = '[Module] Save Module';
export const SAVE_MODULE_SUCCESS = '[Module] Save Module Success';
export const SAVE_MODULE_ERROR = '[Module] Save Module Error';
export const UPDATE_MODULE = '[Module] Update Module';
export const UPDATE_MODULE_SUCCESS = '[Module] Update Module Success';
export const UPDATE_MODULE_ERROR = '[Module] Update Module Error';
export const REMOVE_MODULE = '[Module] Remove Module';
export const REMOVE_MODULE_SUCCESS = '[Module] Remove Module Success';
export const REMOVE_MODULE_ERROR = '[Module] Remove Module Error';


export const findPagedModulesAction = createAction(
    FIND_PAGED_MODULES,
    props<{ filter: string, page: number }>());

export const findPagedModulesSuccessAction = createAction(
    FIND_PAGED_MODULES_SUCCESS,
    props<ModuleResult>());

export const findPagedModulesErrorAction = createAction(
    FIND_PAGED_MODULES_ERROR,
    props<ApplicationError>());


export const findModulesAction = createAction(
    FIND_MODULES,
    props<{ filter: string }>());

export const findModulesSuccessAction = createAction(
    FIND_MODULES_SUCCESS,
    props<{ modules: Module[] }>());

export const findModulesErrorAction = createAction(
    FIND_MODULES_ERROR,
    props<ApplicationError>());

export const findModuleByCodeAction = createAction(
    FIND_MODULE_BY_CODE,
    props<{ code: string }>());

export const findModuleByCodeSuccessAction = createAction(
    FIND_MODULE_BY_CODE_SUCCESS,
    props<Module>());

export const findModuleByCodeErrorAction = createAction(
    FIND_MODULE_BY_CODE_ERROR,
    props<ApplicationError>());

export const saveModuleAction = createAction(
    SAVE_MODULE,
    props<Module>());

export const saveModuleSuccessAction = createAction(
    SAVE_MODULE_SUCCESS,
    props<ApplicationSuccess>());

export const saveModuleErrorAction = createAction(
    SAVE_MODULE_ERROR,
    props<ApplicationError>());

export const updateModuleAction = createAction(
    UPDATE_MODULE,
    props<Module>());

export const updateModuleSuccessAction = createAction(
    UPDATE_MODULE_SUCCESS,
    props<ApplicationSuccess>());

export const updateModuleErrorAction = createAction(
    UPDATE_MODULE_ERROR,
    props<ApplicationError>());

export const removeModuleAction = createAction(
    REMOVE_MODULE,
    props<Module>());

export const removeModuleSuccessAction = createAction(
    REMOVE_MODULE_SUCCESS,
    props<ApplicationSuccess>());

export const removeModuleErrorAction = createAction(
    REMOVE_MODULE_ERROR,
    props<ApplicationError>());

