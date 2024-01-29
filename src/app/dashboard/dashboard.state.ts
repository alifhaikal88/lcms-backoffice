import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';

export const FEATURE_NAME = 'dashboard';
export const selectDashboardModuleState = createFeatureSelector<DashboardModuleState>(
    FEATURE_NAME
);

export interface DashboardModuleState {
}

export const reducers: ActionReducerMap<DashboardModuleState> = {
};

export interface State extends AppState {
    dashboard: DashboardModuleState;
}
