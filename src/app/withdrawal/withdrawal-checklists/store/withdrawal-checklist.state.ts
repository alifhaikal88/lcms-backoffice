import {
    initWithdrawalChecklist,
    initWithdrawalChecklistResult,
    initWithdrawalChecklists,
    WithdrawalChecklist,
    WithdrawalChecklistResult
} from '@app/shared/models/withdrawal-checklist.model';

export interface WithdrawalChecklistState {
    withdrawalChecklistResult: WithdrawalChecklistResult;
    withdrawalChecklistChoices: WithdrawalChecklist[];
    withdrawalChecklist: WithdrawalChecklist;
}

export const initState: WithdrawalChecklistState = {
    withdrawalChecklistResult: initWithdrawalChecklistResult,
    withdrawalChecklistChoices: initWithdrawalChecklists,
    withdrawalChecklist: initWithdrawalChecklist,
};
