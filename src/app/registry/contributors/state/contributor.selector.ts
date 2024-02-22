import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectContributorState = createSelector(selectRegistryModuleState, state => state.contributorState);
export const selectContributorResult = createSelector(selectContributorState, state => state.contributorResult);
export const selectContributor = createSelector(selectContributorState, state => state.contributor);
export const selectContributorAccounts = createSelector(selectContributorState, state => state.contributorAccounts);
export const selectContributorBeneficiaries = createSelector(selectContributorState, state => state.contributorBeneficiaries);
export const selectContributorChoices = createSelector(selectContributorState, state => state.contributorChoices);
