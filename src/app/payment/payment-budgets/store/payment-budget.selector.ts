import {createSelector} from '@ngrx/store';
import {selectPaymentModuleState} from "@app/payment/payment.state";

export const selectPaymentBudgetState = createSelector(selectPaymentModuleState, state => state.paymentBudgetState);
export const selectPaymentBudgets = createSelector(selectPaymentBudgetState, state => state.paymentBudgets);
export const selectPaymentBudget = createSelector(selectPaymentBudgetState, state => state.paymentBudget);
export const selectVouchers = createSelector(selectPaymentBudgetState, state => state.vouchers);
export const selectTodayPaymentBudget = createSelector(selectPaymentBudgetState, state => state.todayPaymentBudget);
