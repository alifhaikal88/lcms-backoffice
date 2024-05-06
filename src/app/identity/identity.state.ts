import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {UserState} from '@app/identity/users/store/user.state';
import {userReducer} from '@app/identity/users/store/user.reducer';
import {staffReducer} from '@app/identity/staffs/store/staff.reducer';
import {StaffState} from '@app/identity/staffs/store/staff.state';
import {
    userOnboardingApplicationReducer
} from "@app/identity/user-onboarding-applications/store/user-onboarding-application.reducer";
import {
    UserOnboardingApplicationState
} from "@app/identity/user-onboarding-applications/store/user-onboarding-application.state";
import {GroupState} from "@app/identity/groups/store/group.state";
import {groupReducer} from "@app/identity/groups/store/group.reducer";
import {
    UserTransferApplicationState
} from "@app/identity/user-transfer-applications/store/user-transfer-application.state";
import {
    userTransferApplicationReducer
} from "@app/identity/user-transfer-applications/store/user-transfer-application.reducer";

export const FEATURE_NAME = 'identity';
export const selectIdentityModuleState = createFeatureSelector<IdentityModuleState>(
    FEATURE_NAME
);

export interface IdentityModuleState {
    userState: UserState;
    groupState: GroupState;
    staffState: StaffState;
    userOnboardingApplicationState: UserOnboardingApplicationState;
    userTransferApplicationState: UserTransferApplicationState;
}

export const reducers: ActionReducerMap<IdentityModuleState> = {
    userState: userReducer,
    groupState: groupReducer,
    staffState: staffReducer,
    userOnboardingApplicationState: userOnboardingApplicationReducer,
    userTransferApplicationState: userTransferApplicationReducer,
};


export interface State extends AppState {
    identity: IdentityModuleState;
}
