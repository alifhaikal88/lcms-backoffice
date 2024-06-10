import {createSelector} from '@ngrx/store';
import {selectFrontdeskModuleState} from "@app/frontdesk/frontdesk.state";

export const selectRegistryState = createSelector(selectFrontdeskModuleState, state => state.registryState);
export const selectContributorResult = createSelector(selectRegistryState, state => state.contributorResult);
export const selectContributor = createSelector(selectRegistryState, state => state.contributor);
export const selectContributorServices = createSelector(selectRegistryState, state => state.contributorServices);
export const selectContributorService = createSelector(selectRegistryState, state => state.contributorService);
export const selectContributorAccounts = createSelector(selectRegistryState, state => state.contributorAccounts);
export const selectContributorAccount = createSelector(selectRegistryState, state => state.contributorAccount);
export const selectContributionRevisionTracker = createSelector(selectRegistryState, state => state.contributionRevisionTracker);
export const selectContributionRevisionTrackers = createSelector(selectRegistryState, state => state.contributionRevisionTrackers);
