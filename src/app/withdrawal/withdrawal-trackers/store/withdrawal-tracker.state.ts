import {
    initWithdrawalTracker,
    initWithdrawalTrackerResult,
    WithdrawalTracker,
    WithdrawalTrackerResult
} from "@app/shared/models/withdrawal-tracker.model";

export interface WithdrawalTrackerState {
    withdrawalTracker: WithdrawalTracker;
    withdrawalTrackerResult: WithdrawalTrackerResult;
}

export const initState: WithdrawalTrackerState = {
    withdrawalTracker: initWithdrawalTracker,
    withdrawalTrackerResult: initWithdrawalTrackerResult,
};
