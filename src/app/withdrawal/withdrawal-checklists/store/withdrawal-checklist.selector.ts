import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectWithdrawalChecklistState = createSelector(selectWithdrawalModuleState, state => state.withdrawalChecklistState);
export const selectWithdrawalChecklistResult = createSelector(selectWithdrawalChecklistState, state => state.withdrawalChecklistResult);
export const selectWithdrawalChecklistChoices = createSelector(selectWithdrawalChecklistState, state => state.withdrawalChecklistChoices);
export const selectWithdrawalChecklist = createSelector(selectWithdrawalChecklistState, state => state.withdrawalChecklist);
