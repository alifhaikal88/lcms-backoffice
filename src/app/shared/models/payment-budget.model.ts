import {MetaObject} from '@app/shared/models/meta-object.model';

export interface PaymentBudget extends MetaObject {
    uuid: string;
    code: string;
    description: string;
    budgetDate: Date;
    budgetedAmount: number;
    accumulatedAmount: number;
    balanceAmount: number;
    thresholdAmount: number;
    today: boolean;
}

export interface PaymentBudgetResult {
    data: PaymentBudget[];
    totalSize: number;
    page: number;
}

export const initPaymentBudget: PaymentBudget = {
    today: false,
    balanceAmount: 0,
    thresholdAmount: 0,
    uuid: "",
    accumulatedAmount: 0, budgetDate: undefined, budgetedAmount: 0, code: "", description: ""
};

export const initPaymentBudgets: PaymentBudget[] = [];

export const initPaymentBudgetResult: PaymentBudgetResult = {
    data: [], totalSize: 0, page: 0
};
