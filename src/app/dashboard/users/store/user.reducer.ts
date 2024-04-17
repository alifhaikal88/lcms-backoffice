import {Action, createReducer, on} from '@ngrx/store';
import {findMyUserProfileSuccessAction} from "@app/dashboard/users/store/user.action";
import {initState, UserState} from "@app/dashboard/users/store/user.state";

const reducer = createReducer(
    initState,
    on(findMyUserProfileSuccessAction, (state, result) => {
        return {...state, myUserProfile: result};
    }),
);

export function userReducer(state: UserState | undefined, action: Action) {
    return reducer(state, action);
}
