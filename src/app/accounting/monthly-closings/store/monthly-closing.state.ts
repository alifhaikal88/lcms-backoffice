import {
    initMonthlyClosing,
    initMonthlyClosingRecordResult,
    initMonthlyClosingResult,
    initMonthlyClosingTaskResult,
    initMonthlyClosingTaskSummary,
    MonthlyClosing,
    MonthlyClosingRecordSummaryResult,
    MonthlyClosingResult,
    MonthlyClosingTaskSummary,
    MonthlyClosingTaskSummaryResult
} from '@app/shared/models/monthly-closing.model';

export interface MonthlyClosingState {
    monthlyClosingTaskResult: MonthlyClosingTaskSummaryResult;
    monthlyClosingTask: MonthlyClosingTaskSummary;
    monthlyClosingRecordResult: MonthlyClosingRecordSummaryResult;
    monthlyClosingResult: MonthlyClosingResult;
    monthlyClosing: MonthlyClosing;
    monthlyClosingAssignedTaskCount: number;
    monthlyClosingPooledTaskCount: number;
    // monthlyClosingTransactions: MonthlyClosingTransaction[];
}

export const initState: MonthlyClosingState = {
    monthlyClosingTaskResult: initMonthlyClosingTaskResult,
    monthlyClosingTask: initMonthlyClosingTaskSummary,
    monthlyClosingRecordResult: initMonthlyClosingRecordResult,
    monthlyClosingResult: initMonthlyClosingResult,
    monthlyClosing: initMonthlyClosing,
    monthlyClosingAssignedTaskCount: 0,
    monthlyClosingPooledTaskCount: 0,
    // monthlyClosingTransactions: initMonthlyClosingTransactions,
};
