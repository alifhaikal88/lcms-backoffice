import {Action, createReducer, on} from '@ngrx/store';
import {initMonthlyClosingTaskSummary,} from '@app/shared/models/monthly-closing.model';
import {
    countMonthlyClosingTaskSuccessAction,
    findArchivedMonthlyClosingsSuccessAction,
    findAssignedMonthlyClosingsSuccessAction,
    findMonthlyClosingByReferenceNoSuccessAction,
    findMonthlyClosingTaskByTaskIdSuccessAction,
    findPagedMonthlyClosingsSuccessAction,
    findPooledMonthlyClosingsSuccessAction,
    loadMonthlyClosingAction,
    newMonthlyClosingTaskAction,
} from '@app/accounting/monthly-closings/store/monthly-closing.action';
import {initState, MonthlyClosingState} from '@app/accounting/monthly-closings/store/monthly-closing.state';


const reducer = createReducer(
    initState,
    on(findPagedMonthlyClosingsSuccessAction, (state, result) => {
        return {...state, monthlyClosingResult: result};
    }),
    on(findAssignedMonthlyClosingsSuccessAction, (state, result) => {
        return {...state, monthlyClosingTaskResult: result};
    }),
    on(findPooledMonthlyClosingsSuccessAction, (state, result) => {
        return {...state, monthlyClosingTaskResult: result};
    }),
    on(findArchivedMonthlyClosingsSuccessAction, (state, result) => {
        return {...state, monthlyClosingRecordResult: result};
    }),
    on(countMonthlyClosingTaskSuccessAction, (state, count) => {
        return {...state, monthlyClosingTaskCount: count};
    }),
    on(findMonthlyClosingTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, monthlyClosingTask: result};
    }),
    on(loadMonthlyClosingAction, (state, result) => {
        return {...state, monthlyClosing: result};
    }),
    on(newMonthlyClosingTaskAction, (state, result) => {
        return {...state, monthlyClosingTask: initMonthlyClosingTaskSummary};
    }),
    on(findMonthlyClosingByReferenceNoSuccessAction, (state, result) => {
        return {...state, monthlyClosing: result};
    }),
    // on(findMonthlyClosingTransactionsSuccessAction, (state, {transactions}) => {
    //     return {...state, monthlyClosingTransactions:transactions };
    // }),
);

export function monthlyClosingReducer(state: MonthlyClosingState | undefined, action: Action) {
    return reducer(state, action);
}
