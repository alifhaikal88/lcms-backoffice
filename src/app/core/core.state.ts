import {createFeatureSelector} from '@ngrx/store';
import {AuthenticationState} from '@app/core/authentication/state/authentication.state';
import {authenticationReducer} from '@app/core/authentication/state/authentication.reducer';

export const FEATURE_NAME = 'core';
export const selectAuthState = createFeatureSelector<AuthenticationState>(
    'authentication'
);

export interface AppState  {
    authentication: AuthenticationState;
}

export const reducers = {
    authentication: authenticationReducer
};

