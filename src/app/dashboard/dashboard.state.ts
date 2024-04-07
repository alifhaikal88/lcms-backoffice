import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {DashboardPageState} from "@app/dashboard/dashboard-pages/store/dashboard-page.state";
import {dashboardPageReducer} from "@app/dashboard/dashboard-pages/store/dashboard-page.reducer";

export const FEATURE_NAME = 'dashboard';
export const selectDashboardModuleState = createFeatureSelector<DashboardModuleState>(
    FEATURE_NAME
);

export interface DashboardModuleState {
    dashboardPageState: DashboardPageState;
}

export const reducers: ActionReducerMap<DashboardModuleState> = {
    dashboardPageState: dashboardPageReducer,
};

export interface State extends AppState {
    dashboard: DashboardModuleState;
}
