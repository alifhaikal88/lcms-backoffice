import {createSelector} from '@ngrx/store';
import {selectCommonModuleState} from '@app/common/common.state';

export const selectAccountCodeState = createSelector(selectCommonModuleState, state => state.accountCodeState);
export const selectAccountCodeResult = createSelector(selectAccountCodeState, state => state.accountCodeResult);
export const selectAccountCodeChoices = createSelector(selectAccountCodeState, state => state.accountCodeChoices);
export const selectAccountCode = createSelector(selectAccountCodeState, state => state.accountCode);
