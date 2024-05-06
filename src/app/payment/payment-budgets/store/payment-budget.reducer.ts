import {Action, createReducer, on} from '@ngrx/store';
import {
    findPaymentBudgetByUuidSuccessAction,
    findPaymentBudgetsSuccessAction, findVouchersSuccessAction,
} from '@app/payment/payment-budgets/store/payment-budget.action';
import {initState, PaymentBudgetState} from '@app/payment/payment-budgets/store/payment-budget.state';


const reducer = createReducer(
    initState,
    on(findPaymentBudgetsSuccessAction, (state, {budgets}) => {
        return {...state, paymentBudgets: budgets};
    }),
    on(findPaymentBudgetByUuidSuccessAction, (state, budget) => {
        return {...state, paymentBudget: budget};
    }),
    on(findVouchersSuccessAction, (state, {vouchers}) => {
        return {...state, vouchers: vouchers};
    }),
);

export function paymentBudgetReducer(state: PaymentBudgetState | undefined, action: Action) {
    return reducer(state, action);
}
