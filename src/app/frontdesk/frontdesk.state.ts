import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {withdrawalReducer} from "@app/frontdesk/withdrawals/store/withdrawal.reducer";
import {RegistryState} from "@app/frontdesk/registry/store/registry.state";
import {WithdrawalState} from "@app/frontdesk/withdrawals/store/withdrawal.state";
import {registryReducer} from "@app/frontdesk/registry/store/registry.reducer";

export const FEATURE_NAME = 'frontdesk';
export const selectFrontdeskModuleState = createFeatureSelector<FrontdeskModuleState>(
    FEATURE_NAME
);

export interface FrontdeskModuleState {
    registryState: RegistryState;
    withdrawalState: WithdrawalState;
}

export const reducers: ActionReducerMap<FrontdeskModuleState> = {
    registryState: registryReducer,
    withdrawalState: withdrawalReducer,
};

export interface State extends AppState {
    frontdesk: FrontdeskModuleState;
}
