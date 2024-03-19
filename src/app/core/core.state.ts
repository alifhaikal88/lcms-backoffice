import {createFeatureSelector} from '@ngrx/store';
import {AuthenticationState} from '@app/core/authentication/store/authentication.state';
import {authenticationReducer} from '@app/core/authentication/store/authentication.reducer';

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

