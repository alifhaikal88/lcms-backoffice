import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedStaffSuccessAction,
    findStaffByUsernameSuccessAction,
    findStaffDetailByUsernameSuccessAction,
    findStaffsSuccessAction
} from '@app/identity/staffs/store/staff.action';
import {initState, StaffState} from '@app/identity/staffs/store/staff.state';


const reducer = createReducer(
    initState,
    on(findPagedStaffSuccessAction, (state, result) => {
        return {...state, staffResult: result};
    }),
    on(findStaffByUsernameSuccessAction, (state, staff) => {
        return {...state, staff};
    }),
    on(findStaffDetailByUsernameSuccessAction, (state, staffDetail) => {
        return {...state, staffDetail};
    }),
    on(findStaffsSuccessAction, (state, {staffs}) => {
        return {...state, staffs};
    }),
);

export function staffReducer(state: StaffState | undefined, action: Action) {
    return reducer(state, action);
}
