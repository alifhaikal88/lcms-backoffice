import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectContributorEntryState = createSelector(selectRegistryModuleState, state => state.contributorEntryState);
export const selectContributorEntryResult = createSelector(selectContributorEntryState, state => state.contributorEntryResult);
export const selectMyContributorEntryResult = createSelector(selectContributorEntryState, state => state.myContributorEntryResult);
export const selectMyContributorStatements = createSelector(selectContributorEntryState, state => state.myContributorStatements);
