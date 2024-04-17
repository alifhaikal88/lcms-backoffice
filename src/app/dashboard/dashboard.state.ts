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
import {UserState} from "@app/dashboard/users/store/user.state";
import {userReducer} from "@app/dashboard/users/store/user.reducer";

export const FEATURE_NAME = 'dashboard';
export const selectDashboardModuleState = createFeatureSelector<DashboardModuleState>(
    FEATURE_NAME
);

export interface DashboardModuleState {
    dashboardPageState: DashboardPageState;
    applicationNotificationState: ApplicationNotificationState;
    userState: UserState;
}

export const reducers: ActionReducerMap<DashboardModuleState> = {
    dashboardPageState: dashboardPageReducer,
    applicationNotificationState: applicationNotificationReducer,
    userState: userReducer,
};

export interface State extends AppState {
    dashboard: DashboardModuleState;
}
