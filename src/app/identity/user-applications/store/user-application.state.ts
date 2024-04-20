import {
    initUserApplication,
    initUserApplicationRecordResult,
    initUserApplicationResult,
    initUserApplicationTaskResult,
    initUserApplicationTaskSummary,
    UserApplication,
    UserApplicationRecordSummaryResult,
    UserApplicationResult,
    UserApplicationTaskSummary,
    UserApplicationTaskSummaryResult
} from '@app/shared/models/user-application.model';
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface UserApplicationState {
    userApplicationTaskCount: TaskCount;
    userApplicationTaskResult: UserApplicationTaskSummaryResult;
    userApplicationTask: UserApplicationTaskSummary;
    userApplicationRecordResult: UserApplicationRecordSummaryResult;
    userApplicationResult: UserApplicationResult;
    userApplication: UserApplication;
}

export const initState: UserApplicationState = {
    userApplicationTaskCount: initTaskCount,
    userApplicationTaskResult: initUserApplicationTaskResult,
    userApplicationTask: initUserApplicationTaskSummary,
    userApplicationRecordResult: initUserApplicationRecordResult,
    userApplicationResult: initUserApplicationResult,
    userApplication: initUserApplication,
};
