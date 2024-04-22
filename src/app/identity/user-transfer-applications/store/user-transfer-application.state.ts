import {
    initUserTransferApplication,
    initUserTransferApplicationRecordResult,
    initUserTransferApplicationResult,
    initUserTransferApplicationTaskResult,
    initUserTransferApplicationTaskSummary,
    UserTransferApplication,
    UserTransferApplicationRecordSummaryResult,
    UserTransferApplicationResult,
    UserTransferApplicationTaskSummary,
    UserTransferApplicationTaskSummaryResult
} from '@app/shared/models/user-transfer-application.model';
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface UserTransferApplicationState {
    userTransferApplicationTaskCount: TaskCount;
    userTransferApplicationTaskResult: UserTransferApplicationTaskSummaryResult;
    userTransferApplicationTask: UserTransferApplicationTaskSummary;
    userTransferApplicationRecordResult: UserTransferApplicationRecordSummaryResult;
    userTransferApplicationResult: UserTransferApplicationResult;
    userTransferApplication: UserTransferApplication;
}

export const initState: UserTransferApplicationState = {
    userTransferApplicationTaskCount: initTaskCount,
    userTransferApplicationTaskResult: initUserTransferApplicationTaskResult,
    userTransferApplicationTask: initUserTransferApplicationTaskSummary,
    userTransferApplicationRecordResult: initUserTransferApplicationRecordResult,
    userTransferApplicationResult: initUserTransferApplicationResult,
    userTransferApplication: initUserTransferApplication,
};
