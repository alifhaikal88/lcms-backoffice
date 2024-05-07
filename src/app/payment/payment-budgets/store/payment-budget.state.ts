import {initPaymentBudget, initPaymentBudgets, PaymentBudget} from '@app/shared/models/payment-budget.model';
import {initVouchers, Voucher} from "@app/shared/models/voucher.model";

export interface PaymentBudgetState {
    paymentBudgets: PaymentBudget[];
    paymentBudget: PaymentBudget;
    paymentBudgetChoices: PaymentBudget[];
    vouchers: Voucher[];
    todayPaymentBudget: PaymentBudget;
}

export const initState: PaymentBudgetState = {
    paymentBudgets: initPaymentBudgets,
    paymentBudget: initPaymentBudget,
    paymentBudgetChoices: initPaymentBudgets,
    vouchers: initVouchers,
    todayPaymentBudget: initPaymentBudget
};
