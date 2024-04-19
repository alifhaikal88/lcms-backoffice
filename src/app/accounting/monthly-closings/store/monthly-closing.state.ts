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
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface MonthlyClosingState {
    monthlyClosingTaskCount: TaskCount;
    monthlyClosingTaskResult: MonthlyClosingTaskSummaryResult;
    monthlyClosingTask: MonthlyClosingTaskSummary;
    monthlyClosingRecordResult: MonthlyClosingRecordSummaryResult;
    monthlyClosingResult: MonthlyClosingResult;
    monthlyClosing: MonthlyClosing;
    // monthlyClosingTransactions: MonthlyClosingTransaction[];
}

export const initState: MonthlyClosingState = {
    monthlyClosingTaskCount: initTaskCount,
    monthlyClosingTaskResult: initMonthlyClosingTaskResult,
    monthlyClosingTask: initMonthlyClosingTaskSummary,
    monthlyClosingRecordResult: initMonthlyClosingRecordResult,
    monthlyClosingResult: initMonthlyClosingResult,
    monthlyClosing: initMonthlyClosing,
    // monthlyClosingTransactions: initMonthlyClosingTransactions,
};
