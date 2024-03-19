import {createSelector} from '@ngrx/store';
import {selectIdentityModuleState} from '@app/identity/identity.state';

export const selectStaffState = createSelector(selectIdentityModuleState, state => state.staffState);
export const selectStaffResult = createSelector(selectStaffState, state => state.staffResult);
export const selectStaff = createSelector(selectStaffState, state => state.staff);

export const selectStaffs = createSelector(selectStaffState, state => state.staffs);
export const selectStaffDetail = createSelector(selectStaffState, state => state.staffDetail);
