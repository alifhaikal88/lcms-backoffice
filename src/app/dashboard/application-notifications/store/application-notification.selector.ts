import {createSelector} from '@ngrx/store';
import {selectDashboardModuleState} from "@app/dashboard/dashboard.state";

export const selectApplicationNotificationState = createSelector(selectDashboardModuleState, state => state.applicationNotificationState);
export const selectApplicationNotificationResult = createSelector(selectApplicationNotificationState, state => state.applicationNotificationResult);
export const selectLatestApplicationNotifications = createSelector(selectApplicationNotificationState, state => state.latestApplicationNotifications);
