import {createSelector} from '@ngrx/store';
import {selectCommonModuleState} from '@app/common/common.state';

export const selectAccountCodeState = createSelector(selectCommonModuleState, state => state.accountCodeState);
export const selectAccountCodeResult = createSelector(selectAccountCodeState, state => state.accountCodeResult);
export const selectAccountCodes = createSelector(selectAccountCodeState, state => state.accountCodes);
export const selectAccountCode = createSelector(selectAccountCodeState, state => state.accountCode);
