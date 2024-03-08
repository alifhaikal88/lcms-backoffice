import {Action, createReducer, on} from '@ngrx/store';
import {initDividendSimulationTaskSummary,} from '@app/shared/models/dividend-simulation.model';
import {
    countAssignedDividendSimulationSuccessAction,
    countPooledDividendSimulationSuccessAction,
    findAssignedDividendSimulationsSuccessAction,
    findDividendSimulationByReferenceNoSuccessAction, findDividendSimulationOptionsSuccessAction,
    findDividendSimulationTaskByTaskIdSuccessAction,
    findPagedDividendSimulationsSuccessAction,
    findPooledDividendSimulationsSuccessAction,
    findRecordDividendSimulationsSuccessAction,
    loadDividendSimulationAction,
    newDividendSimulationTaskAction,
} from '@app/dividend/dividend-simulations/store/dividend-simulation.action';
import {initState, DividendSimulationState} from '@app/dividend/dividend-simulations/store/dividend-simulation.state';


const reducer = createReducer(
    initState,
    on(findPagedDividendSimulationsSuccessAction, (state, result) => {
        return {...state, dividendSimulationResult: result};
    }),
    on(findAssignedDividendSimulationsSuccessAction, (state, result) => {
        return {...state, dividendSimulationTaskResult: result};
    }),
    on(findPooledDividendSimulationsSuccessAction, (state, result) => {
        return {...state, dividendSimulationTaskResult: result};
    }),
    on(countAssignedDividendSimulationSuccessAction, (state, {count}) => {
        return {...state, dividendSimulationAssignedTaskCount: count};
    }),
    on(countPooledDividendSimulationSuccessAction, (state, {count}) => {
        return {...state, dividendSimulationPooledTaskCount: count};
    }),
    on(findDividendSimulationTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, dividendSimulationTask: result};
    }),
    on(loadDividendSimulationAction, (state, result) => {
        return {...state, dividendSimulation: result};
    }),
    on(newDividendSimulationTaskAction, (state, result) => {
        return {...state, dividendSimulationTask: initDividendSimulationTaskSummary};
    }),
    on(findRecordDividendSimulationsSuccessAction, (state, result) => {
        return {...state, dividendSimulationRecordResult: result};
    }),
    on(findDividendSimulationByReferenceNoSuccessAction, (state, result) => {
        return {...state, dividendSimulation: result};
    }),
    on(findDividendSimulationOptionsSuccessAction, (state, {options}) => {
        return {...state, dividendSimulationOptions: options};
    }),
);

export function dividendSimulationReducer(state: DividendSimulationState | undefined, action: Action) {
    return reducer(state, action);
}
