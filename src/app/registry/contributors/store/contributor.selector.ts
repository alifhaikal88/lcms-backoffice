import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectContributorState = createSelector(selectRegistryModuleState, state => state.contributorState);
export const selectContributorResult = createSelector(selectContributorState, state => state.contributorResult);
export const selectContributor = createSelector(selectContributorState, state => state.contributor);
export const selectContributorChoices = createSelector(selectContributorState, state => state.contributorChoices);
export const selectContributorAuditResult = createSelector(selectContributorState, state => state.contributorAuditResult);
export const selectContributorAccounts = createSelector(selectContributorState, state => state.contributorAccounts);
export const selectContributorServices = createSelector(selectContributorState, state => state.contributorServices);
export const selectContributorBeneficiaries = createSelector(selectContributorState, state => state.contributorBeneficiaries);
export const selectContributions = createSelector(selectContributorState, state => state.contributions);
