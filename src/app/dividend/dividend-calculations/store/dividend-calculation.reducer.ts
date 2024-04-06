import {Action, createReducer, on} from '@ngrx/store';
import {initDividendCalculationTaskSummary,} from '@app/shared/models/dividend-calculation.model';
import {
    countAssignedDividendCalculationSuccessAction,
    countPooledDividendCalculationSuccessAction,
    findAssignedDividendCalculationsSuccessAction,
    findDividendCalculationByReferenceNoSuccessAction,
    findDividendCalculationCandidatesSuccessAction,
    findDividendCalculationCandidateSummariesSuccessAction,
    findDividendCalculationOptionsSuccessAction, findDividendCalculationPayoutSummariesSuccessAction,
    findDividendCalculationTaskByTaskIdSuccessAction,
    findPagedDividendCalculationsSuccessAction,
    findPooledDividendCalculationsSuccessAction,
    findRecordDividendCalculationsSuccessAction,
    loadDividendCalculationAction,
    newDividendCalculationTaskAction,
} from '@app/dividend/dividend-calculations/store/dividend-calculation.action';
import {
    DividendCalculationState,
    initState
} from '@app/dividend/dividend-calculations/store/dividend-calculation.state';


const reducer = createReducer(
    initState,
    on(findPagedDividendCalculationsSuccessAction, (state, result) => {
        return {...state, dividendCalculationResult: result};
    }),
    on(findAssignedDividendCalculationsSuccessAction, (state, result) => {
        return {...state, dividendCalculationTaskResult: result};
    }),
    on(findPooledDividendCalculationsSuccessAction, (state, result) => {
        return {...state, dividendCalculationTaskResult: result};
    }),
    on(countAssignedDividendCalculationSuccessAction, (state, {count}) => {
        return {...state, dividendCalculationAssignedTaskCount: count};
    }),
    on(countPooledDividendCalculationSuccessAction, (state, {count}) => {
        return {...state, dividendCalculationPooledTaskCount: count};
    }),
    on(findDividendCalculationTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, dividendCalculationTask: result};
    }),
    on(loadDividendCalculationAction, (state, result) => {
        return {...state, dividendCalculation: result};
    }),
    on(newDividendCalculationTaskAction, (state, result) => {
        return {...state, dividendCalculationTask: initDividendCalculationTaskSummary};
    }),
    on(findRecordDividendCalculationsSuccessAction, (state, result) => {
        return {...state, dividendCalculationRecordResult: result};
    }),
    on(findDividendCalculationByReferenceNoSuccessAction, (state, result) => {
        return {...state, dividendCalculation: result};
    }),
    on(findDividendCalculationCandidatesSuccessAction, (state, {candidates}) => {
        return {...state, dividendCalculationCandidates: candidates};
    }),
    on(findDividendCalculationCandidateSummariesSuccessAction, (state, {summaries}) => {
        return {...state, dividendCalculationCandidateSummaries: summaries};
    }),
    on(findDividendCalculationPayoutSummariesSuccessAction, (state, {summaries}) => {
        return {...state, dividendCalculationPayoutSummaries: summaries};
    }),
    on(findDividendCalculationOptionsSuccessAction, (state, {options}) => {
        return {...state, dividendCalculationOptions: options};
    }),
);

export function dividendCalculationReducer(state: DividendCalculationState | undefined, action: Action) {
    return reducer(state, action);
}
