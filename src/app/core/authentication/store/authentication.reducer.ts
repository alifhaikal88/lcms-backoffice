import {AuthenticationState, initState} from '@app/core/authentication/store/authentication.state';
import {Action, createReducer, on} from '@ngrx/store';
import {loginAction, loginErrorAction, loginSuccessAction} from '@app/core/authentication/store/authentication.action';


const reducer = createReducer(
    initState,
    on(loginAction, (state, result) => {
        return {...state, isAuthenticated: false, isLoading: true, authStatus: 'Login...', error: ''};
    }),
    on(loginSuccessAction, (state, result) => {
        return {...state, isAuthenticated: false, isLoading: true, authStatus: 'Login...', error: ''};
    }),
    on(loginErrorAction, (state, result) => {
        let message = 'todo'; // result.error?
        // if (!result['error'].error_description) {
        //     message = 'Username does not exists';
        // } else {
        //     message = result['error'].error_description;
        // }
        return {
            ...state,
            isAuthenticated: false,
            isLoading: true,
            status: message,
            error: message
        };
    })
);

export function authenticationReducer(state: AuthenticationState | undefined, action: Action) {
    return reducer(state, action);
}


