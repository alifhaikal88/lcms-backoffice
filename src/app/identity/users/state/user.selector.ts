import {createSelector} from '@ngrx/store';
import {selectIdentityState} from '@app/identity/identity.state';

export const selectUserState = createSelector(selectIdentityState, state => state.userState);
export const selectUserResult = createSelector(selectUserState, state => state.userResult);
export const selectUser = createSelector(selectUserState, state => state.user);
export const selectUsers = createSelector(selectUserState, state => state.users);

export const selectUserForm = createSelector(selectUserState, state => state.userForm);
