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

export interface UserApplicationState {
    userApplicationTaskResult: UserApplicationTaskSummaryResult;
    userApplicationTask: UserApplicationTaskSummary;
    userApplicationRecordResult: UserApplicationRecordSummaryResult;
    userApplicationResult: UserApplicationResult;
    userApplication: UserApplication;
    userApplicationAssignedTaskCount: number;
    userApplicationPooledTaskCount: number;
}

export const initState: UserApplicationState = {
    userApplicationTaskResult: initUserApplicationTaskResult,
    userApplicationTask: initUserApplicationTaskSummary,
    userApplicationRecordResult: initUserApplicationRecordResult,
    userApplicationResult: initUserApplicationResult,
    userApplication: initUserApplication,
    userApplicationAssignedTaskCount: 0,
    userApplicationPooledTaskCount: 0,
};
