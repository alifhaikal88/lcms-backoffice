import {createSelector} from '@ngrx/store';
import {selectIdentityModuleState} from '@app/identity/identity.state';

export const selectUserState = createSelector(selectIdentityModuleState, state => state.userState);
export const selectUserResult = createSelector(selectUserState, state => state.userResult);
export const selectUser = createSelector(selectUserState, state => state.user);
export const selectUsers = createSelector(selectUserState, state => state.users);

export const selectUserForm = createSelector(selectUserState, state => state.userForm);
