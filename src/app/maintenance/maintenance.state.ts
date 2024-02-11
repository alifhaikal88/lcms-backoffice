import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {DayState} from "@app/maintenance/days/state/day.state";
import {dayReducer} from "@app/maintenance/days/state/day.reducer";

export const FEATURE_NAME = 'maintenance';
export const selectMaintenanceModuleState = createFeatureSelector<MaintenanceModuleState>(
    FEATURE_NAME
);

export interface MaintenanceModuleState {
    dayState: DayState
    // eventState: EventState
    // eventCallbackState: EventCallbackState
}

export const reducers: ActionReducerMap<MaintenanceModuleState> = {
    dayState: dayReducer,
    // eventState: EventState
    // eventCallbackState: EventCallbackState
};


export interface State extends AppState {
    maintenance: MaintenanceModuleState;
}
