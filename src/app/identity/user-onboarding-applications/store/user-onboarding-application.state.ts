import {
    initUserOnboardingApplication,
    initUserOnboardingApplicationRecordResult,
    initUserOnboardingApplicationResult,
    initUserOnboardingApplicationTaskResult,
    initUserOnboardingApplicationTaskSummary,
    UserOnboardingApplication,
    UserOnboardingApplicationRecordSummaryResult,
    UserOnboardingApplicationResult,
    UserOnboardingApplicationTaskSummary,
    UserOnboardingApplicationTaskSummaryResult
} from '@app/shared/models/user-onboarding-application.model';
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface UserOnboardingApplicationState {
    userOnboardingApplicationTaskCount: TaskCount;
    userOnboardingApplicationTaskResult: UserOnboardingApplicationTaskSummaryResult;
    userOnboardingApplicationTask: UserOnboardingApplicationTaskSummary;
    userOnboardingApplicationRecordResult: UserOnboardingApplicationRecordSummaryResult;
    userOnboardingApplicationResult: UserOnboardingApplicationResult;
    userOnboardingApplication: UserOnboardingApplication;
}

export const initState: UserOnboardingApplicationState = {
    userOnboardingApplicationTaskCount: initTaskCount,
    userOnboardingApplicationTaskResult: initUserOnboardingApplicationTaskResult,
    userOnboardingApplicationTask: initUserOnboardingApplicationTaskSummary,
    userOnboardingApplicationRecordResult: initUserOnboardingApplicationRecordResult,
    userOnboardingApplicationResult: initUserOnboardingApplicationResult,
    userOnboardingApplication: initUserOnboardingApplication,
};
