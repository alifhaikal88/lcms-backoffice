import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';

export const FEATURE_NAME = 'receivable';
export const selectReceivableModuleState = createFeatureSelector<ReceivableModuleState>(
    FEATURE_NAME
);

export const reducers: ActionReducerMap<ReceivableModuleState> = {
};

export interface ReceivableModuleState {
}

export interface State extends AppState {
    receivable: ReceivableModuleState;
}
