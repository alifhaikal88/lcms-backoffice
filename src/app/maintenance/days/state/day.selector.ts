import {createSelector} from '@ngrx/store';
import {selectMaintenanceModuleState} from '@app/maintenance/maintenance.state';

export const selectDayState = createSelector(selectMaintenanceModuleState, state => state.dayState);
export const selectDays = createSelector(selectDayState, state => state.days);
export const selectDay = createSelector(selectDayState, state => state.day);
