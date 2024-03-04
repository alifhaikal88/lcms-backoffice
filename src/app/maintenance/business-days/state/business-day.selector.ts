import {createSelector} from '@ngrx/store';
import {selectMaintenanceModuleState} from '@app/maintenance/maintenance.state';

export const selectDayState = createSelector(selectMaintenanceModuleState, state => state.dayState);
export const selectDays = createSelector(selectDayState, state => state.businessDays);
export const selectDay = createSelector(selectDayState, state => state.businessDay);
export const selectMonth = createSelector(selectDayState, state => state.month);
export const selectYear = createSelector(selectDayState, state => state.year);
