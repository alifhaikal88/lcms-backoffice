import {createSelector} from '@ngrx/store';
import {selectDashboardModuleState} from "@app/dashboard/dashboard.state";

export const selectDashboardPageState = createSelector(selectDashboardModuleState, state => state.dashboardPageState);
export const selectDashboardPageResult = createSelector(selectDashboardPageState, state => state.dashboardPageResult);
export const selectDashboardPageChoices = createSelector(selectDashboardPageState, state => state.dashboardPageChoices);
export const selectDashboardPage = createSelector(selectDashboardPageState, state => state.dashboardPage);
