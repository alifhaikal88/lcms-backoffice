import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {
    WithdrawalEscalationConfiguration,
    WithdrawalEscalationConfigurationResult
} from '@app/shared/models/withdrawal-escalation-configuration.model';

export const FIND_PAGED_WITHDRAWAL_ESCALATION_CONFIGURATIONS = '[WithdrawalEscalationConfiguration] Find Paged WithdrawalEscalationConfiguration';
export const FIND_PAGED_WITHDRAWAL_ESCALATION_CONFIGURATIONS_SUCCESS = '[WithdrawalEscalationConfiguration] Find Paged WithdrawalEscalationConfiguration Success';
export const FIND_PAGED_WITHDRAWAL_ESCALATION_CONFIGURATIONS_ERROR = '[WithdrawalEscalationConfiguration] Find Paged WithdrawalEscalationConfiguration Error';
export const FIND_WITHDRAWAL_ESCALATION_CONFIGURATIONS = '[WithdrawalEscalationConfiguration] Find WithdrawalEscalationConfiguration';
export const FIND_WITHDRAWAL_ESCALATION_CONFIGURATIONS_SUCCESS = '[WithdrawalEscalationConfiguration] Find WithdrawalEscalationConfiguration Success';
export const FIND_WITHDRAWAL_ESCALATION_CONFIGURATIONS_ERROR = '[WithdrawalEscalationConfiguration] Find WithdrawalEscalationConfiguration Error';
export const FIND_WITHDRAWAL_ESCALATION_CONFIGURATION_BY_KEY = '[WithdrawalEscalationConfiguration] Find WithdrawalEscalationConfiguration By Key';
export const FIND_WITHDRAWAL_ESCALATION_CONFIGURATION_BY_KEY_SUCCESS = '[WithdrawalEscalationConfiguration] Find WithdrawalEscalationConfiguration By Key Success';
export const FIND_WITHDRAWAL_ESCALATION_CONFIGURATION_BY_KEY_ERROR = '[WithdrawalEscalationConfiguration] Find WithdrawalEscalationConfiguration By Key Error';
export const SAVE_WITHDRAWAL_ESCALATION_CONFIGURATION = '[WithdrawalEscalationConfiguration] Save WithdrawalEscalationConfiguration';
export const SAVE_WITHDRAWAL_ESCALATION_CONFIGURATION_SUCCESS = '[WithdrawalEscalationConfiguration] Save WithdrawalEscalationConfiguration Success';
export const SAVE_WITHDRAWAL_ESCALATION_CONFIGURATION_ERROR = '[WithdrawalEscalationConfiguration] Save WithdrawalEscalationConfiguration Error';
export const UPDATE_WITHDRAWAL_ESCALATION_CONFIGURATION = '[WithdrawalEscalationConfiguration] Update WithdrawalEscalationConfiguration';
export const UPDATE_WITHDRAWAL_ESCALATION_CONFIGURATION_SUCCESS = '[WithdrawalEscalationConfiguration] Update WithdrawalEscalationConfiguration Success';
export const UPDATE_WITHDRAWAL_ESCALATION_CONFIGURATION_ERROR = '[WithdrawalEscalationConfiguration] Update WithdrawalEscalationConfiguration Error';
export const REMOVE_WITHDRAWAL_ESCALATION_CONFIGURATION = '[WithdrawalEscalationConfiguration] Remove WithdrawalEscalationConfiguration';
export const REMOVE_WITHDRAWAL_ESCALATION_CONFIGURATION_SUCCESS = '[WithdrawalEscalationConfiguration] Remove WithdrawalEscalationConfiguration Success';
export const REMOVE_WITHDRAWAL_ESCALATION_CONFIGURATION_ERROR = '[WithdrawalEscalationConfiguration] Remove WithdrawalEscalationConfiguration Error';


export const findPagedWithdrawalEscalationConfigurationsAction = createAction(
    FIND_PAGED_WITHDRAWAL_ESCALATION_CONFIGURATIONS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedWithdrawalEscalationConfigurationsSuccessAction = createAction(
    FIND_PAGED_WITHDRAWAL_ESCALATION_CONFIGURATIONS_SUCCESS,
    props<WithdrawalEscalationConfigurationResult>());

export const findPagedWithdrawalEscalationConfigurationsErrorAction = createAction(
    FIND_PAGED_WITHDRAWAL_ESCALATION_CONFIGURATIONS_ERROR,
    props<ApplicationError>());


export const findWithdrawalEscalationConfigurationsAction = createAction(
    FIND_WITHDRAWAL_ESCALATION_CONFIGURATIONS,
    props<{ filter: string }>());

export const findWithdrawalEscalationConfigurationsSuccessAction = createAction(
    FIND_WITHDRAWAL_ESCALATION_CONFIGURATIONS_SUCCESS,
    props<{ configurations: WithdrawalEscalationConfiguration[] }>());

export const findWithdrawalEscalationConfigurationsErrorAction = createAction(
    FIND_WITHDRAWAL_ESCALATION_CONFIGURATIONS_ERROR,
    props<ApplicationError>());

export const findWithdrawalEscalationConfigurationByKeyAction = createAction(
    FIND_WITHDRAWAL_ESCALATION_CONFIGURATION_BY_KEY,
    props<{ key: string }>());

export const findWithdrawalEscalationConfigurationByKeySuccessAction = createAction(
    FIND_WITHDRAWAL_ESCALATION_CONFIGURATION_BY_KEY_SUCCESS,
    props<WithdrawalEscalationConfiguration>());

export const findWithdrawalEscalationConfigurationByKeyErrorAction = createAction(
    FIND_WITHDRAWAL_ESCALATION_CONFIGURATION_BY_KEY_ERROR,
    props<ApplicationError>());

export const saveWithdrawalEscalationConfigurationAction = createAction(
    SAVE_WITHDRAWAL_ESCALATION_CONFIGURATION,
    props<WithdrawalEscalationConfiguration>());

export const saveWithdrawalEscalationConfigurationSuccessAction = createAction(
    SAVE_WITHDRAWAL_ESCALATION_CONFIGURATION_SUCCESS,
    props<ApplicationSuccess>());

export const saveWithdrawalEscalationConfigurationErrorAction = createAction(
    SAVE_WITHDRAWAL_ESCALATION_CONFIGURATION_ERROR,
    props<ApplicationError>());

export const updateWithdrawalEscalationConfigurationAction = createAction(
    UPDATE_WITHDRAWAL_ESCALATION_CONFIGURATION,
    props<WithdrawalEscalationConfiguration>());

export const updateWithdrawalEscalationConfigurationSuccessAction = createAction(
    UPDATE_WITHDRAWAL_ESCALATION_CONFIGURATION_SUCCESS,
    props<ApplicationSuccess>());

export const updateWithdrawalEscalationConfigurationErrorAction = createAction(
    UPDATE_WITHDRAWAL_ESCALATION_CONFIGURATION_ERROR,
    props<ApplicationError>());

export const removeWithdrawalEscalationConfigurationAction = createAction(
    REMOVE_WITHDRAWAL_ESCALATION_CONFIGURATION,
    props<WithdrawalEscalationConfiguration>());

export const removeWithdrawalEscalationConfigurationSuccessAction = createAction(
    REMOVE_WITHDRAWAL_ESCALATION_CONFIGURATION_SUCCESS,
    props<ApplicationSuccess>());

export const removeWithdrawalEscalationConfigurationErrorAction = createAction(
    REMOVE_WITHDRAWAL_ESCALATION_CONFIGURATION_ERROR,
    props<ApplicationError>());

