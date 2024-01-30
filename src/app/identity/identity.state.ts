import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {UserState} from '@app/identity/users/state/user.state';
import {userReducer} from '@app/identity/users/state/user.reducer';
import {staffReducer} from '@app/identity/staffs/state/staff.reducer';
import {StaffState} from '@app/identity/staffs/state/staff.state';
import {userApplicationReducer} from "@app/identity/user-applications/store/user-application.reducer";
import {UserApplicationState} from "@app/identity/user-applications/store/user-application.state";
import {GroupState} from "@app/identity/groups/state/group.state";
import {groupReducer} from "@app/identity/groups/state/group.reducer";

export const FEATURE_NAME = 'identity';
export const selectIdentityModuleState = createFeatureSelector<IdentityModuleState>(
    FEATURE_NAME
);

export interface IdentityModuleState {
    userState: UserState;
    groupState: GroupState;
    staffState: StaffState;
    userApplicationState: UserApplicationState;
}

export const reducers: ActionReducerMap<IdentityModuleState> = {
    userState: userReducer,
    groupState: groupReducer,
    staffState: staffReducer,
    userApplicationState: userApplicationReducer,
};


export interface State extends AppState {
    identity: IdentityModuleState;
}
