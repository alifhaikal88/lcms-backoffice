import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from "@app/withdrawal/withdrawal.state";

export const selectRetirementRegulationState = createSelector(selectWithdrawalModuleState, state => state.retirementRegulationState);
export const selectRetirementRegulationResult = createSelector(selectRetirementRegulationState, state => state.retirementRegulationResult);
export const selectRetirementRegulationChoices = createSelector(selectRetirementRegulationState, state => state.retirementRegulationChoices);
export const selectRetirementRegulation = createSelector(selectRetirementRegulationState, state => state.retirementRegulation);
