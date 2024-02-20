import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectProgramState = createSelector(selectWithdrawalModuleState, state => state.programState);
export const selectProgramResult = createSelector(selectProgramState, state => state.programResult);
export const selectProgramChoices = createSelector(selectProgramState, state => state.programChoices);
export const selectProgram = createSelector(selectProgramState, state => state.program);
