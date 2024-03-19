import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectContributionCodeState = createSelector(selectRegistryModuleState, state => state.contributionCodeState);
export const selectContributionCodeResult = createSelector(selectContributionCodeState, state => state.contributionCodeResult);
export const selectContributionCodes = createSelector(selectContributionCodeState, state => state.contributionCodes);
export const selectContributionCode = createSelector(selectContributionCodeState, state => state.contributionCode);
export const selectContributionCodeChoices = createSelector(selectContributionCodeState, state => state.contributionCodeChoices);
