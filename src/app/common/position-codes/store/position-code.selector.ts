import {createSelector} from '@ngrx/store';
import {selectCommonModuleState} from '@app/common/common.state';

export const selectPositionCodeState = createSelector(selectCommonModuleState, state => state.positionCodeState);
export const selectPositionCodeResult = createSelector(selectPositionCodeState, state => state.positionCodeResult);
export const selectPositionCodesChoices = createSelector(selectPositionCodeState, state => state.positionCodeChoices);
export const selectPositionCode = createSelector(selectPositionCodeState, state => state.positionCode);
