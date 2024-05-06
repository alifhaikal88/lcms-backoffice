import {Action, createReducer, on} from '@ngrx/store';
import {initYearlyClosingTaskSummary,} from '@app/shared/models/yearly-closing.model';
import {
    countYearlyClosingTaskSuccessAction,
    findArchivedYearlyClosingsSuccessAction,
    findAssignedYearlyClosingsSuccessAction,
    findPagedYearlyClosingsSuccessAction,
    findPooledYearlyClosingsSuccessAction,
    findYearlyClosingByReferenceNoSuccessAction,
    findYearlyClosingTaskByTaskIdSuccessAction,
    loadYearlyClosingAction,
    newYearlyClosingTaskAction,
} from '@app/accounting/yearly-closings/store/yearly-closing.action';
import {initState, YearlyClosingState} from '@app/accounting/yearly-closings/store/yearly-closing.state';


const reducer = createReducer(
    initState,
    on(findPagedYearlyClosingsSuccessAction, (state, result) => {
        return {...state, yearlyClosingResult: result};
    }),
    on(findAssignedYearlyClosingsSuccessAction, (state, result) => {
        return {...state, yearlyClosingTaskResult: result};
    }),
    on(findPooledYearlyClosingsSuccessAction, (state, result) => {
        return {...state, yearlyClosingTaskResult: result};
    }),
    on(findArchivedYearlyClosingsSuccessAction, (state, result) => {
        return {...state, yearlyClosingRecordResult: result};
    }),
    on(countYearlyClosingTaskSuccessAction, (state, count) => {
        return {...state, yearlyClosingAssignedTaskCount: count};
    }),
    on(findYearlyClosingTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, yearlyClosingTask: result};
    }),
    on(loadYearlyClosingAction, (state, result) => {
        return {...state, yearlyClosing: result};
    }),
    on(newYearlyClosingTaskAction, (state, result) => {
        return {...state, yearlyClosingTask: initYearlyClosingTaskSummary};
    }),
    on(findYearlyClosingByReferenceNoSuccessAction, (state, result) => {
        return {...state, yearlyClosing: result};
    }),
    // on(findYearlyClosingTransactionsSuccessAction, (state, {transactions}) => {
    //     return {...state, yearlyClosingTransactions:transactions };
    // }),
);

export function yearlyClosingReducer(state: YearlyClosingState | undefined, action: Action) {
    return reducer(state, action);
}
