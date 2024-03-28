import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from "@app/withdrawal/withdrawal.state";

export const selectEosCodeState = createSelector(selectWithdrawalModuleState, state => state.eosCodeState);
export const selectEosCodeResult = createSelector(selectEosCodeState, state => state.eosCodeResult);
export const selectEosCodeChoices = createSelector(selectEosCodeState, state => state.eosCodeChoices);
export const selectEosCode = createSelector(selectEosCodeState, state => state.eosCode);
