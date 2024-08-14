import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectContributionState = createSelector(selectRegistryModuleState, state => state.contributionInstructionState);
export const selectContributionInstructionResult = createSelector(selectContributionState, state => state.contributionInstructionResult);
export const selectContribution = createSelector(selectContributionState, state => state.contributionInstruction);
