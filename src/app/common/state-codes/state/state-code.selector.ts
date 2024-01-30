import {createSelector} from '@ngrx/store';
import {selectCommonModuleState} from '@app/common/common.state';

export const selectStateCodeState = createSelector(selectCommonModuleState, state => state.stateCodeState);
export const selectStateCodeResult = createSelector(selectStateCodeState, state => state.stateCodeResult);
export const selectStateCodes = createSelector(selectStateCodeState, state => state.stateCodes);
export const selectStateCode = createSelector(selectStateCodeState, state => state.stateCode);
