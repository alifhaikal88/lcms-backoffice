import {createSelector} from '@ngrx/store';
import {selectIdentityModuleState} from '@app/identity/identity.state';

export const selectGroupState = createSelector(selectIdentityModuleState, state => state.groupState);
export const selectGroupResult = createSelector(selectGroupState, state => state.groupResult);
export const selectGroups = createSelector(selectGroupState, state => state.groups);
export const selectGroup = createSelector(selectGroupState, state => state.group);
export const selectGroupMembers = createSelector(selectGroupState, state => state.groupMembers);
