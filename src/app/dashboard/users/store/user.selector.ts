import {createSelector} from '@ngrx/store';
import {selectDashboardModuleState} from "@app/dashboard/dashboard.state";

export const selectApplicationNotificationState = createSelector(selectDashboardModuleState, state => state.userState);
export const selectMyUserProfile = createSelector(selectApplicationNotificationState, state => state.myUserProfile);
