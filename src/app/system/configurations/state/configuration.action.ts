import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Configuration, ConfigurationResult} from '@app/shared/models/configuration.model';

export const FIND_PAGED_CONFIGURATIONS = '[Configuration] Find Paged Configuration';
export const FIND_PAGED_CONFIGURATIONS_SUCCESS = '[Configuration] Find Paged Configuration Success';
export const FIND_PAGED_CONFIGURATIONS_ERROR = '[Configuration] Find Paged Configuration Error';
export const FIND_CONFIGURATIONS = '[Configuration] Find Configuration';
export const FIND_CONFIGURATIONS_SUCCESS = '[Configuration] Find Configuration Success';
export const FIND_CONFIGURATIONS_ERROR = '[Configuration] Find Configuration Error';
export const FIND_CONFIGURATION_BY_KEY = '[Configuration] Find Configuration By Key';
export const FIND_CONFIGURATION_BY_KEY_SUCCESS = '[Configuration] Find Configuration By Key Success';
export const FIND_CONFIGURATION_BY_KEY_ERROR = '[Configuration] Find Configuration By Key Error';
export const SAVE_CONFIGURATION = '[Configuration] Save Configuration';
export const SAVE_CONFIGURATION_SUCCESS = '[Configuration] Save Configuration Success';
export const SAVE_CONFIGURATION_ERROR = '[Configuration] Save Configuration Error';
export const UPDATE_CONFIGURATION = '[Configuration] Update Configuration';
export const UPDATE_CONFIGURATION_SUCCESS = '[Configuration] Update Configuration Success';
export const UPDATE_CONFIGURATION_ERROR = '[Configuration] Update Configuration Error';
export const REMOVE_CONFIGURATION = '[Configuration] Remove Configuration';
export const REMOVE_CONFIGURATION_SUCCESS = '[Configuration] Remove Configuration Success';
export const REMOVE_CONFIGURATION_ERROR = '[Configuration] Remove Configuration Error';


export const findPagedConfigurationsAction = createAction(
    FIND_PAGED_CONFIGURATIONS,
    props<{ filter: string, page: number }>());

export const findPagedConfigurationsSuccessAction = createAction(
    FIND_PAGED_CONFIGURATIONS_SUCCESS,
    props<ConfigurationResult>());

export const findPagedConfigurationsErrorAction = createAction(
    FIND_PAGED_CONFIGURATIONS_ERROR,
    props<ApplicationError>());


export const findConfigurationsAction = createAction(
    FIND_CONFIGURATIONS,
    props<{ filter: string }>());

export const findConfigurationsSuccessAction = createAction(
    FIND_CONFIGURATIONS_SUCCESS,
    props<{ configurations: Configuration[] }>());

export const findConfigurationsErrorAction = createAction(
    FIND_CONFIGURATIONS_ERROR,
    props<ApplicationError>());

export const findConfigurationByKeyAction = createAction(
    FIND_CONFIGURATION_BY_KEY,
    props<{ key: string }>());

export const findConfigurationByKeySuccessAction = createAction(
    FIND_CONFIGURATION_BY_KEY_SUCCESS,
    props<Configuration>());

export const findConfigurationByKeyErrorAction = createAction(
    FIND_CONFIGURATION_BY_KEY_ERROR,
    props<ApplicationError>());

export const saveConfigurationAction = createAction(
    SAVE_CONFIGURATION,
    props<Configuration>());

export const saveConfigurationSuccessAction = createAction(
    SAVE_CONFIGURATION_SUCCESS,
    props<ApplicationSuccess>());

export const saveConfigurationErrorAction = createAction(
    SAVE_CONFIGURATION_ERROR,
    props<ApplicationError>());

export const updateConfigurationAction = createAction(
    UPDATE_CONFIGURATION,
    props<Configuration>());

export const updateConfigurationSuccessAction = createAction(
    UPDATE_CONFIGURATION_SUCCESS,
    props<ApplicationSuccess>());

export const updateConfigurationErrorAction = createAction(
    UPDATE_CONFIGURATION_ERROR,
    props<ApplicationError>());

export const removeConfigurationAction = createAction(
    REMOVE_CONFIGURATION,
    props<Configuration>());

export const removeConfigurationSuccessAction = createAction(
    REMOVE_CONFIGURATION_SUCCESS,
    props<ApplicationSuccess>());

export const removeConfigurationErrorAction = createAction(
    REMOVE_CONFIGURATION_ERROR,
    props<ApplicationError>());

