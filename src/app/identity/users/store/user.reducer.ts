import {Action, createReducer, on} from '@ngrx/store';
import {initState, UserState} from '@app/identity/users/store/user.state';
import {
    findPagedUsersSuccessAction,
    findUserByUsernameSuccessAction,
    findUserFormByUsernameSuccessAction, lookupUsersAction, lookupUsersSuccessAction,
} from '@app/identity/users/store/user.action';


const reducer = createReducer(
        initState,
        on(findPagedUsersSuccessAction, (state, result) => {
            return {...state, userResult: result};
        }),
        on(lookupUsersSuccessAction, (state, {choices}) => {
            return {...state, userChoices: choices};
        }),
        on(findUserByUsernameSuccessAction, (state, user) => {
            return {...state, user: user};
        }),
        on(findUserFormByUsernameSuccessAction, (state, userDetail) => {
            return {...state, userDetail: userDetail};
        }),
    )
;

export function userReducer(state: UserState | undefined, action: Action) {
    return reducer(state, action);
}
