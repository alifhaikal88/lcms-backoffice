import {Action, createReducer, on} from '@ngrx/store';
import {initContributionVerificationTaskSummary,} from '@app/shared/models/contribution-verification.model';
import {
    countAssignedContributionVerificationSuccessAction,
    countPooledContributionVerificationSuccessAction,
    findAssignedContributionVerificationsSuccessAction,
    findContributionVerificationByReferenceNoSuccessAction,
    findContributionVerificationTaskByTaskIdSuccessAction,
    findContributionVerificationTransactionsSuccessAction,
    findPagedContributionVerificationsSuccessAction,
    findPooledContributionVerificationsSuccessAction,
    findRecordContributionVerificationsSuccessAction,
    loadContributionVerificationAction,
    newContributionVerificationTaskAction
} from "@app/deposit/contribution-verifications/store/contribution-verification.action";
import {
    ContributionVerificationState,
    initState
} from "@app/deposit/contribution-verifications/store/contribution-verification.state";


const reducer = createReducer(
    initState,
    on(findPagedContributionVerificationsSuccessAction, (state, result) => {
        return {...state, contributionVerificationResult: result};
    }),
    on(findAssignedContributionVerificationsSuccessAction, (state, result) => {
        return {...state, contributionVerificationTaskResult: result};
    }),
    on(findPooledContributionVerificationsSuccessAction, (state, result) => {
        return {...state, contributionVerificationTaskResult: result};
    }),
    on(countAssignedContributionVerificationSuccessAction, (state, {count}) => {
        return {...state, contributionVerificationAssignedTaskCount: count};
    }),
    on(countPooledContributionVerificationSuccessAction, (state, {count}) => {
        return {...state, contributionVerificationPooledTaskCount: count};
    }),
    on(findContributionVerificationTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, contributionVerificationTask: result};
    }),
    on(loadContributionVerificationAction, (state, result) => {
        return {...state, contributionVerification: result};
    }),
    on(newContributionVerificationTaskAction, (state, result) => {
        return {...state, contributionVerificationTask: initContributionVerificationTaskSummary};
    }),
    on(findRecordContributionVerificationsSuccessAction, (state, result) => {
        return {...state, contributionVerificationRecordResult: result};
    }),
    on(findContributionVerificationByReferenceNoSuccessAction, (state, result) => {
        return {...state, contributionVerification: result};
    }),
    on(findContributionVerificationTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, contributionVerificationTransactions:transactions };
    }),
);

export function contributionVerificationReducer(state: ContributionVerificationState | undefined, action: Action) {
    return reducer(state, action);
}
