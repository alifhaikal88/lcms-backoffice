import {
    Withdrawal,
    WithdrawalResult,
    initWithdrawal,
    initWithdrawalResult,
    initWithdrawals
} from '@app/shared/models/withdrawal.model';

export interface WithdrawalState {
    withdrawalResult: WithdrawalResult;
    withdrawal: Withdrawal;
    withdrawalChoices: Withdrawal[];
}

export const initState: WithdrawalState = {
    withdrawalResult: initWithdrawalResult,
    withdrawal: initWithdrawal,
    withdrawalChoices: initWithdrawals, // lookup
};
