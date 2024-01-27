import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {UserState} from '@app/identity/users/state/user.state';
import {userReducer} from '@app/identity/users/state/user.reducer';
import {staffReducer} from '@app/identity/staffs/state/staff.reducer';
import {StaffState} from '@app/identity/staffs/state/staff.state';

export const FEATURE_NAME = 'identity';
export const selectIdentityState = createFeatureSelector<IdentityState>(
    FEATURE_NAME
);

export const reducers: ActionReducerMap<IdentityState> = {
    userState: userReducer,
    staffState: staffReducer,
};

export interface IdentityState {
    userState: UserState;
    staffState: StaffState;
}

export interface State extends AppState {
    identity: IdentityState;
}
