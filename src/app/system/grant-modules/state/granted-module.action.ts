import {Action, createAction, props} from '@ngrx/store';
import {Principal} from "@app/shared/models/principal.model";
import {GrantedModule} from "@app/shared/models/granted-module.model";
import {ApplicationError} from "@app/shared/models/application-error.model";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";

export const FIND_GRANTED_MODULE = '[GrantedModule] Find Granted Modules';
export const FIND_GRANTED_MODULE_SUCCESS = '[GrantedModule] Find Granted Modules Success';
export const FIND_GRANTED_MODULE_ERROR = '[GrantedModule] Find Granted Modules Error';
export const UPDATE_GRANTED_MODULE = '[GrantedModule] Update Granted Modules';
export const UPDATE_GRANTED_MODULE_SUCCESS = '[GrantedModule] Update Granted Modules Success';
export const UPDATE_GRANTED_MODULE_ERROR = '[GrantedModule] Update Granted Modules Error';

export const findGrantedModulesAction = createAction(
    FIND_GRANTED_MODULE,
    props<Principal>());

export const findGrantedModulesSuccessAction = createAction(
    FIND_GRANTED_MODULE_SUCCESS,
    props<{ grantedModules: GrantedModule[] }>());

export const findGrantedModulesErrorAction = createAction(
    FIND_GRANTED_MODULE_ERROR,
    props<ApplicationError>());

export const updateGrantedModulesAction = createAction(
    UPDATE_GRANTED_MODULE,
    props<{ principal: Principal, grantedModules: GrantedModule[] }>());

export const updateGrantedModulesSuccessAction = createAction(
    UPDATE_GRANTED_MODULE_SUCCESS,
    props<ApplicationSuccess>());

export const updateGrantedModulesErrorAction = createAction(
    UPDATE_GRANTED_MODULE_ERROR,
    props<ApplicationError>());
