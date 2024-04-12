import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {DashboardPageState} from "@app/dashboard/dashboard-pages/store/dashboard-page.state";
import {dashboardPageReducer} from "@app/dashboard/dashboard-pages/store/dashboard-page.reducer";
import {
    ApplicationNotificationState
} from "@app/dashboard/application-notifications/store/application-notification.state";
import {
    applicationNotificationReducer
} from "@app/dashboard/application-notifications/store/application-notification.reducer";

export const FEATURE_NAME = 'dashboard';
export const selectDashboardModuleState = createFeatureSelector<DashboardModuleState>(
    FEATURE_NAME
);

export interface DashboardModuleState {
    dashboardPageState: DashboardPageState;
    applicationNotificationState: ApplicationNotificationState;
}

export const reducers: ActionReducerMap<DashboardModuleState> = {
    dashboardPageState: dashboardPageReducer,
    applicationNotificationState: applicationNotificationReducer,
};

export interface State extends AppState {
    dashboard: DashboardModuleState;
}
