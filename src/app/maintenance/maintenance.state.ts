import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {DayState} from "@app/maintenance/days/state/day.state";
import {dayReducer} from "@app/maintenance/days/state/day.reducer";
import {EventState} from "@app/maintenance/events/state/event.state";
import {eventReducer} from "@app/maintenance/events/state/event.reducer";

export const FEATURE_NAME = 'maintenance';
export const selectMaintenanceModuleState = createFeatureSelector<MaintenanceModuleState>(
    FEATURE_NAME
);

export interface MaintenanceModuleState {
    dayState: DayState
    eventState: EventState
}

export const reducers: ActionReducerMap<MaintenanceModuleState> = {
    dayState: dayReducer,
    eventState: eventReducer,
};


export interface State extends AppState {
    maintenance: MaintenanceModuleState;
}
