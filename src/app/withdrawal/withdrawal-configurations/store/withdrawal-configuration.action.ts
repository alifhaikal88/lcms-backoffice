import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {
    WithdrawalConfiguration,
    WithdrawalConfigurationResult
} from '@app/shared/models/withdrawal-configuration.model';

export const FIND_PAGED_WITHDRAWAL_CONFIGURATIONS = '[WithdrawalConfiguration] Find Paged WithdrawalConfiguration';
export const FIND_PAGED_WITHDRAWAL_CONFIGURATIONS_SUCCESS = '[WithdrawalConfiguration] Find Paged WithdrawalConfiguration Success';
export const FIND_PAGED_WITHDRAWAL_CONFIGURATIONS_ERROR = '[WithdrawalConfiguration] Find Paged WithdrawalConfiguration Error';
export const FIND_WITHDRAWAL_CONFIGURATIONS = '[WithdrawalConfiguration] Find WithdrawalConfiguration';
export const FIND_WITHDRAWAL_CONFIGURATIONS_SUCCESS = '[WithdrawalConfiguration] Find WithdrawalConfiguration Success';
export const FIND_WITHDRAWAL_CONFIGURATIONS_ERROR = '[WithdrawalConfiguration] Find WithdrawalConfiguration Error';
export const FIND_WITHDRAWAL_CONFIGURATION_BY_KEY = '[WithdrawalConfiguration] Find WithdrawalConfiguration By Key';
export const FIND_WITHDRAWAL_CONFIGURATION_BY_KEY_SUCCESS = '[WithdrawalConfiguration] Find WithdrawalConfiguration By Key Success';
export const FIND_WITHDRAWAL_CONFIGURATION_BY_KEY_ERROR = '[WithdrawalConfiguration] Find WithdrawalConfiguration By Key Error';
export const SAVE_WITHDRAWAL_CONFIGURATION = '[WithdrawalConfiguration] Save WithdrawalConfiguration';
export const SAVE_WITHDRAWAL_CONFIGURATION_SUCCESS = '[WithdrawalConfiguration] Save WithdrawalConfiguration Success';
export const SAVE_WITHDRAWAL_CONFIGURATION_ERROR = '[WithdrawalConfiguration] Save WithdrawalConfiguration Error';
export const UPDATE_WITHDRAWAL_CONFIGURATION = '[WithdrawalConfiguration] Update WithdrawalConfiguration';
export const UPDATE_WITHDRAWAL_CONFIGURATION_SUCCESS = '[WithdrawalConfiguration] Update WithdrawalConfiguration Success';
export const UPDATE_WITHDRAWAL_CONFIGURATION_ERROR = '[WithdrawalConfiguration] Update WithdrawalConfiguration Error';
export const REMOVE_WITHDRAWAL_CONFIGURATION = '[WithdrawalConfiguration] Remove WithdrawalConfiguration';
export const REMOVE_WITHDRAWAL_CONFIGURATION_SUCCESS = '[WithdrawalConfiguration] Remove WithdrawalConfiguration Success';
export const REMOVE_WITHDRAWAL_CONFIGURATION_ERROR = '[WithdrawalConfiguration] Remove WithdrawalConfiguration Error';


export const findPagedWithdrawalConfigurationsAction = createAction(
    FIND_PAGED_WITHDRAWAL_CONFIGURATIONS,
    props<{ filter: string, limit: number , page: number }>());

export const findPagedWithdrawalConfigurationsSuccessAction = createAction(
    FIND_PAGED_WITHDRAWAL_CONFIGURATIONS_SUCCESS,
    props<WithdrawalConfigurationResult>());

export const findPagedWithdrawalConfigurationsErrorAction = createAction(
    FIND_PAGED_WITHDRAWAL_CONFIGURATIONS_ERROR,
    props<ApplicationError>());


export const findWithdrawalConfigurationsAction = createAction(
    FIND_WITHDRAWAL_CONFIGURATIONS,
    props<{ filter: string }>());

export const findWithdrawalConfigurationsSuccessAction = createAction(
    FIND_WITHDRAWAL_CONFIGURATIONS_SUCCESS,
    props<{ configurations: WithdrawalConfiguration[] }>());

export const findWithdrawalConfigurationsErrorAction = createAction(
    FIND_WITHDRAWAL_CONFIGURATIONS_ERROR,
    props<ApplicationError>());

export const findWithdrawalConfigurationByKeyAction = createAction(
    FIND_WITHDRAWAL_CONFIGURATION_BY_KEY,
    props<{ key: string }>());

export const findWithdrawalConfigurationByKeySuccessAction = createAction(
    FIND_WITHDRAWAL_CONFIGURATION_BY_KEY_SUCCESS,
    props<WithdrawalConfiguration>());

export const findWithdrawalConfigurationByKeyErrorAction = createAction(
    FIND_WITHDRAWAL_CONFIGURATION_BY_KEY_ERROR,
    props<ApplicationError>());

export const saveWithdrawalConfigurationAction = createAction(
    SAVE_WITHDRAWAL_CONFIGURATION,
    props<WithdrawalConfiguration>());

export const saveWithdrawalConfigurationSuccessAction = createAction(
    SAVE_WITHDRAWAL_CONFIGURATION_SUCCESS,
    props<ApplicationSuccess>());

export const saveWithdrawalConfigurationErrorAction = createAction(
    SAVE_WITHDRAWAL_CONFIGURATION_ERROR,
    props<ApplicationError>());

export const updateWithdrawalConfigurationAction = createAction(
    UPDATE_WITHDRAWAL_CONFIGURATION,
    props<WithdrawalConfiguration>());

export const updateWithdrawalConfigurationSuccessAction = createAction(
    UPDATE_WITHDRAWAL_CONFIGURATION_SUCCESS,
    props<ApplicationSuccess>());

export const updateWithdrawalConfigurationErrorAction = createAction(
    UPDATE_WITHDRAWAL_CONFIGURATION_ERROR,
    props<ApplicationError>());

export const removeWithdrawalConfigurationAction = createAction(
    REMOVE_WITHDRAWAL_CONFIGURATION,
    props<WithdrawalConfiguration>());

export const removeWithdrawalConfigurationSuccessAction = createAction(
    REMOVE_WITHDRAWAL_CONFIGURATION_SUCCESS,
    props<ApplicationSuccess>());

export const removeWithdrawalConfigurationErrorAction = createAction(
    REMOVE_WITHDRAWAL_CONFIGURATION_ERROR,
    props<ApplicationError>());

