import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from "@app/withdrawal/withdrawal.state";

export const selectWithdrawalState = createSelector(selectWithdrawalModuleState, state => state.withdrawalState);
export const selectWithdrawalResult = createSelector(selectWithdrawalState, state => state.withdrawalResult);
export const selectWithdrawal = createSelector(selectWithdrawalState, state => state.withdrawal);
export const selectWithdrawalChoices = createSelector(selectWithdrawalState, state => state.withdrawalChoices);
