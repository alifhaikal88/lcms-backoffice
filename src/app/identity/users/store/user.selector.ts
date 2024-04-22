import {createSelector} from '@ngrx/store';
import {selectIdentityModuleState} from '@app/identity/identity.state';

export const selectUserState = createSelector(selectIdentityModuleState, state => state.userState);
export const selectUserResult = createSelector(selectUserState, state => state.userResult);
export const selectUser = createSelector(selectUserState, state => state.user);
export const selectUserChoices = createSelector(selectUserState, state => state.userChoices);
export const selectUserDetail = createSelector(selectUserState, state => state.userDetail);
