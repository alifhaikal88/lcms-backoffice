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

export interface YearlyClosingState {
    yearlyClosingTaskResult: YearlyClosingTaskSummaryResult;
    yearlyClosingTask: YearlyClosingTaskSummary;
    yearlyClosingRecordResult: YearlyClosingRecordSummaryResult;
    yearlyClosingResult: YearlyClosingResult;
    yearlyClosing: YearlyClosing;
    yearlyClosingAssignedTaskCount: number;
    yearlyClosingPooledTaskCount: number;
    // yearlyClosingTransactions: YearlyClosingTransaction[];
}

export const initState: YearlyClosingState = {
    yearlyClosingTaskResult: initYearlyClosingTaskResult,
    yearlyClosingTask: initYearlyClosingTaskSummary,
    yearlyClosingRecordResult: initYearlyClosingRecordResult,
    yearlyClosingResult: initYearlyClosingResult,
    yearlyClosing: initYearlyClosing,
    yearlyClosingAssignedTaskCount: 0,
    yearlyClosingPooledTaskCount: 0,
    // yearlyClosingTransactions: initYearlyClosingTransactions,
};
