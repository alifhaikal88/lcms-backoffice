import {MetaObject} from '@app/shared/models/meta-object.model';

export interface WithdrawalBudget extends MetaObject {
    uuid: string;
    code: string;
    description: string;
    budgetDate: Date;
    budgetedAmount: number;
    accumulatedAmount: number;
    balanceAmount: number;
    thresholdAmount: number;
}

export interface WithdrawalBudgetResult {
    data: WithdrawalBudget[];
    totalSize: number;
    page: number;
}

export const initWithdrawalBudget: WithdrawalBudget = {
    balanceAmount: 0,
    thresholdAmount: 0,
    uuid: "",
    accumulatedAmount: 0, budgetDate: undefined, budgetedAmount: 0, code: "", description: ""
};

export const initWithdrawalBudgets: WithdrawalBudget[] = [];

export const initWithdrawalBudgetResult: WithdrawalBudgetResult = {
    data: [], totalSize: 0, page: 0
};
