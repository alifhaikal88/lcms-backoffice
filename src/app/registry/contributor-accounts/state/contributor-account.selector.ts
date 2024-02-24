import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectContributorAccountState = createSelector(selectRegistryModuleState, state => state.contributorAccountState);
export const selectContributorAccountResult = createSelector(selectContributorAccountState, state => state.contributorAccountResult);
export const selectContributorAccounts = createSelector(selectContributorAccountState, state => state.contributorAccounts);
export const selectContributorAccount = createSelector(selectContributorAccountState, state => state.contributorAccount);
export const selectCurrentContributorAccountEntries = createSelector(selectContributorAccountState, state => state.currentContributorAccountEntries);
