import {createSelector} from '@ngrx/store';
import {selectCommonModuleState} from '@app/common/common.state';

export const selectUniversityCodeState = createSelector(selectCommonModuleState, state => state.universityCodeState);
export const selectUniversityCodeResult = createSelector(selectUniversityCodeState, state => state.universityCodeResult);
export const selectUniversityCodeChoices = createSelector(selectUniversityCodeState, state => state.universityCodeChoices);
export const selectUniversityCode = createSelector(selectUniversityCodeState, state => state.universityCode);
