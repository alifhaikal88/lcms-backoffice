import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from "@app/withdrawal/withdrawal.state";

export const selectWithdrawalBudgetState = createSelector(selectWithdrawalModuleState, state => state.withdrawalBudgetState);
export const selectWithdrawalBudgets = createSelector(selectWithdrawalBudgetState, state => state.withdrawalBudgets);
export const selectWithdrawalBudget = createSelector(selectWithdrawalBudgetState, state => state.withdrawalBudget);
export const selectWithdrawals = createSelector(selectWithdrawalBudgetState, state => state.withdrawals);
