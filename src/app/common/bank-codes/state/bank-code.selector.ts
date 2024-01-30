import {createSelector} from '@ngrx/store';
import {selectCommonModuleState} from '@app/common/common.state';

export const selectBankCodeState = createSelector(selectCommonModuleState, state => state.bankCodeState);
export const selectBankCodeResult = createSelector(selectBankCodeState, state => state.bankCodeResult);
export const selectBankCodes = createSelector(selectBankCodeState, state => state.bankCodes);
export const selectBankCode = createSelector(selectBankCodeState, state => state.bankCode);
