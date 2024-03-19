import {Action, createReducer, on} from '@ngrx/store';
import {
    findWithdrawalBudgetByUuidSuccessAction,
    findWithdrawalBudgetsSuccessAction,
    findWithdrawalsSuccessAction,
} from '@app/withdrawal/withdrawal-budgets/store/withdrawal-budget.action';
import {initState, WithdrawalBudgetState} from '@app/withdrawal/withdrawal-budgets/store/withdrawal-budget.state';


const reducer = createReducer(
    initState,
    on(findWithdrawalBudgetsSuccessAction, (state, {budgets}) => {
        return {...state, withdrawalBudgets: budgets};
    }),
    on(findWithdrawalBudgetByUuidSuccessAction, (state, budget) => {
        return {...state, withdrawalBudget: budget};
    }),
    on(findWithdrawalsSuccessAction, (state, {withdrawals}) => {
        return {...state, withdrawals: withdrawals};
    }),
);

export function withdrawalBudgetReducer(state: WithdrawalBudgetState | undefined, action: Action) {
    return reducer(state, action);
}
