import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from "@app/withdrawal/withdrawal.state";

export const selectDischargeCodeState = createSelector(selectWithdrawalModuleState, state => state.dischargeCodeState);
export const selectDischargeCodeResult = createSelector(selectDischargeCodeState, state => state.dischargeCodeResult);
export const selectDischargeCodeChoices = createSelector(selectDischargeCodeState, state => state.dischargeCodeChoices);
export const selectDischargeCode = createSelector(selectDischargeCodeState, state => state.dischargeCode);
