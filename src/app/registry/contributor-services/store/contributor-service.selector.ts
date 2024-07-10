import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectContributorServiceState = createSelector(selectRegistryModuleState, state => state.contributorServiceState);
export const selectContributorServiceResult = createSelector(selectContributorServiceState, state => state.contributorServiceResult);
export const selectContributorServices = createSelector(selectContributorServiceState, state => state.contributorServices);
export const selectContributorServiceChoices = createSelector(selectContributorServiceState, state => state.contributorServiceChoices);
export const selectContributorService = createSelector(selectContributorServiceState, state => state.contributorService);
export const selectContributorAccounts = createSelector(selectContributorServiceState, state => state.contributorAccounts);
export const selectContributorServiceAuditResult = createSelector(selectContributorServiceState, state => state.contributorServiceAuditResult);
