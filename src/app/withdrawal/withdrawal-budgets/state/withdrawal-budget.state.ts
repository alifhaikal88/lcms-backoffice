import {
    WithdrawalBudget,
    WithdrawalBudgetResult,
    initWithdrawalBudget,
    initWithdrawalBudgetResult,
    initWithdrawalBudgets
} from '@app/shared/models/withdrawal-budget.model';
import {initWithdrawals, Withdrawal} from "@app/shared/models/withdrawal.model";

export interface WithdrawalBudgetState {
    withdrawalBudgets: WithdrawalBudget[];
    withdrawalBudget: WithdrawalBudget;
    withdrawalBudgetChoices: WithdrawalBudget[];
    withdrawals: Withdrawal[];
}

export const initState: WithdrawalBudgetState = {
    withdrawalBudgets: initWithdrawalBudgets,
    withdrawalBudget: initWithdrawalBudget,
    withdrawalBudgetChoices: initWithdrawalBudgets,
    withdrawals: initWithdrawals
};
