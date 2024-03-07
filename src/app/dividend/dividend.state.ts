import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {DividendSimulationState} from "@app/dividend/dividend-simulations/store/dividend-simulation.state";
import {dividendSimulationReducer} from "@app/dividend/dividend-simulations/store/dividend-simulation.reducer";

export const FEATURE_NAME = 'dividend';
export const selectDividendModuleState = createFeatureSelector<DividendModuleState>(
    FEATURE_NAME
);

export interface DividendModuleState {
    dividendSimulationState: DividendSimulationState;
}

export const reducers: ActionReducerMap<DividendModuleState> = {
    dividendSimulationState: dividendSimulationReducer,
};

export interface State extends AppState {
    dividend: DividendModuleState;
}
