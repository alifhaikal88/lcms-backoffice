import {
    initYearlyClosing,
    initYearlyClosingRecordResult,
    initYearlyClosingResult,
    initYearlyClosingTaskResult,
    initYearlyClosingTaskSummary,
    YearlyClosing,
    YearlyClosingRecordSummaryResult,
    YearlyClosingResult,
    YearlyClosingTaskSummary,
    YearlyClosingTaskSummaryResult
} from '@app/shared/models/yearly-closing.model';
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface YearlyClosingState {
    yearlyClosingTaskCount: TaskCount;
    yearlyClosingTaskResult: YearlyClosingTaskSummaryResult;
    yearlyClosingTask: YearlyClosingTaskSummary;
    yearlyClosingRecordResult: YearlyClosingRecordSummaryResult;
    yearlyClosingResult: YearlyClosingResult;
    yearlyClosing: YearlyClosing;
    // yearlyClosingTransactions: YearlyClosingTransaction[];
}

export const initState: YearlyClosingState = {
    yearlyClosingTaskCount: initTaskCount,
    yearlyClosingTaskResult: initYearlyClosingTaskResult,
    yearlyClosingTask: initYearlyClosingTaskSummary,
    yearlyClosingRecordResult: initYearlyClosingRecordResult,
    yearlyClosingResult: initYearlyClosingResult,
    yearlyClosing: initYearlyClosing,
    // yearlyClosingTransactions: initYearlyClosingTransactions,
};
