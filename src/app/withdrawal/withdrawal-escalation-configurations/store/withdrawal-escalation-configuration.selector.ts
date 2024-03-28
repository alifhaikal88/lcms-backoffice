import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from "@app/withdrawal/withdrawal.state";

export const selectWithdrawalEscalationConfigurationState = createSelector(selectWithdrawalModuleState, state => state.withdrawalEscalationConfigurationState);
export const selectWithdrawalEscalationConfigurationResult = createSelector(selectWithdrawalEscalationConfigurationState, state => state.withdrawalEscalationConfigurationResult);
export const selectWithdrawalEscalationConfigurations = createSelector(selectWithdrawalEscalationConfigurationState, state => state.withdrawalEscalationConfigurations);
export const selectWithdrawalEscalationConfiguration = createSelector(selectWithdrawalEscalationConfigurationState, state => state.withdrawalEscalationConfiguration);
