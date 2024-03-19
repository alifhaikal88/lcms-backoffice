import {createSelector} from '@ngrx/store';
import {selectMaintenanceModuleState} from '@app/maintenance/maintenance.state';

export const selectEventState = createSelector(selectMaintenanceModuleState, state => state.eventState);
export const selectEventResult = createSelector(selectEventState, state => state.eventResult);
export const selectEvents = createSelector(selectEventState, state => state.events);
export const selectEvent = createSelector(selectEventState, state => state.event);
export const selectEventCallbacks = createSelector(selectEventState, state => state.eventCallbacks);
