import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from "@app/withdrawal/withdrawal.state";

export const selectEscalationCodeState = createSelector(selectWithdrawalModuleState, state => state.escalationCodeState);
export const selectEscalationCodeResult = createSelector(selectEscalationCodeState, state => state.escalationCodeResult);
export const selectEscalationCodeChoices = createSelector(selectEscalationCodeState, state => state.escalationCodeChoices);
export const selectEscalationCode = createSelector(selectEscalationCodeState, state => state.escalationCode);
