import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {ReportState} from "@app/report/store/report.state";
import {reportReducer} from "@app/report/store/report.reducer";

export const FEATURE_NAME = 'report';
export const selectReportModuleState = createFeatureSelector<ReportModuleState>(
    FEATURE_NAME
);

export interface ReportModuleState {
    reportState: ReportState;
}

export const reducers: ActionReducerMap<ReportModuleState> = {
    reportState: reportReducer,
};

export interface State extends AppState {
    report: ReportModuleState;
}
