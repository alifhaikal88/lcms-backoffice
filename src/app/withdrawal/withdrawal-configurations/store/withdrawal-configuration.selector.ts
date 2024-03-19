import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from "@app/withdrawal/withdrawal.state";

export const selectWithdrawalConfigurationState = createSelector(selectWithdrawalModuleState, state => state.withdrawalConfigurationState);
export const selectWithdrawalConfigurationResult = createSelector(selectWithdrawalConfigurationState, state => state.withdrawalConfigurationResult);
export const selectWithdrawalConfigurations = createSelector(selectWithdrawalConfigurationState, state => state.withdrawalConfigurations);
export const selectWithdrawalConfiguration = createSelector(selectWithdrawalConfigurationState, state => state.withdrawalConfiguration);
