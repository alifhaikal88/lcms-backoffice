import {Action, createReducer, on} from '@ngrx/store';
import {initState, UserState} from '@app/identity/users/store/user.state';
import {
    findPagedUserSuccessAction,
    findUserByUsernameSuccessAction,
    findUserFormByUsernameSuccessAction,
    findUsersSuccessAction
} from '@app/identity/users/store/user.action';


const reducer = createReducer(
    initState,
    on(findPagedUserSuccessAction, (state, result) => {
        return {...state, userResult: result};
    }),
    on(findUserByUsernameSuccessAction, (state, user) => {
        return {...state, user};
    }),
    on(findUserFormByUsernameSuccessAction, (state, userForm) => {
        return {...state, userForm};
    }),
    on(findUsersSuccessAction, (state, {users}) => {
        return {...state, users};
    })
);

export function userReducer(state: UserState | undefined, action: Action) {
    return reducer(state, action);
}
