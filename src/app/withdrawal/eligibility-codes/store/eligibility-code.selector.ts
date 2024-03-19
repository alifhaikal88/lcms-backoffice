import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from "@app/withdrawal/withdrawal.state";

export const selectEligibilityCodeState = createSelector(selectWithdrawalModuleState, state => state.eligibilityCodeState);
export const selectEligibilityCodeResult = createSelector(selectEligibilityCodeState, state => state.eligibilityCodeResult);
export const selectEligibilityCodeChoices = createSelector(selectEligibilityCodeState, state => state.eligibilityCodeChoices);
export const selectEligibilityCode = createSelector(selectEligibilityCodeState, state => state.eligibilityCode);
