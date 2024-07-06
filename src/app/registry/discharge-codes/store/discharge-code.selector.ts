import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from "@app/registry/registry.state";

export const selectDischargeCodeState = createSelector(selectRegistryModuleState, state => state.dischargeCodeState);
export const selectDischargeCodeResult = createSelector(selectDischargeCodeState, state => state.dischargeCodeResult);
export const selectDischargeCodeChoices = createSelector(selectDischargeCodeState, state => state.dischargeCodeChoices);
export const selectDischargeCode = createSelector(selectDischargeCodeState, state => state.dischargeCode);
