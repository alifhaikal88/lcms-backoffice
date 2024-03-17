import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from "@app/withdrawal/withdrawal.state";

export const selectUniversityCodeState = createSelector(selectWithdrawalModuleState, state => state.universityCodeState);
export const selectUniversityCodeResult = createSelector(selectUniversityCodeState, state => state.universityCodeResult);
export const selectUniversityCodeChoices = createSelector(selectUniversityCodeState, state => state.universityCodeChoices);
export const selectUniversityCode = createSelector(selectUniversityCodeState, state => state.universityCode);
