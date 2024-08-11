import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectInstructionCodeState = createSelector(selectRegistryModuleState, state => state.instructionCodeState);
export const selectInstructionCodeResult = createSelector(selectInstructionCodeState, state => state.instructionCodeResult);
export const selectInstructionCodes = createSelector(selectInstructionCodeState, state => state.instructionCodes);
export const selectInstructionCode = createSelector(selectInstructionCodeState, state => state.instructionCode);
