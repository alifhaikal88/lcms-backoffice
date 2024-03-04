import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {BusinessDayState} from "@app/maintenance/business-days/state/business-day.state";
import {businessDayReducer} from "@app/maintenance/business-days/state/business-day.reducer";
import {EventState} from "@app/maintenance/events/state/event.state";
import {eventReducer} from "@app/maintenance/events/state/event.reducer";

export const FEATURE_NAME = 'maintenance';
export const selectMaintenanceModuleState = createFeatureSelector<MaintenanceModuleState>(
    FEATURE_NAME
);

export interface MaintenanceModuleState {
    dayState: BusinessDayState
    eventState: EventState
}

export const reducers: ActionReducerMap<MaintenanceModuleState> = {
    dayState: businessDayReducer,
    eventState: eventReducer,
};


export interface State extends AppState {
    maintenance: MaintenanceModuleState;
}
