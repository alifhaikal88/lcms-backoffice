import {createSelector} from '@ngrx/store';
import {selectCommonModuleState} from '@app/common/common.state';

export const selectBusinessYearState = createSelector(selectCommonModuleState, state => state.businessYearState);
export const selectBusinessYearResult = createSelector(selectBusinessYearState, state => state.businessYearResult);
export const selectBusinessYearChoices = createSelector(selectBusinessYearState, state => state.businessYearChoices);
export const selectBusinessYear = createSelector(selectBusinessYearState, state => state.businessYear);
export const selectBusinessMonths = createSelector(selectBusinessYearState, state => state.businessMonths);
