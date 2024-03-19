import {createSelector} from '@ngrx/store';
import {selectAuthState} from '@app/core/core.state';

export const selectAuthLoading = createSelector(selectAuthState, (s) => s.isLoading);
export const selectAuthStatus = createSelector(selectAuthState, (s) => s.status);
export const selectAuthIsAuthenticated = createSelector(selectAuthState, (s) => s.isAuthenticated);
export const selectAuthAccessToken = createSelector(selectAuthState, (s) => s.accessToken);
export const selectAuthError = createSelector(selectAuthState, (s) => s.error);
