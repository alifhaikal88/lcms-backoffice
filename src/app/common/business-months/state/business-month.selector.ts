import {createSelector} from '@ngrx/store';
import {selectCommonModuleState} from '@app/common/common.state';

export const selectBusinessMonthState = createSelector(selectCommonModuleState, state => state.businessMonthState);
export const selectBusinessMonthResult = createSelector(selectBusinessMonthState, state => state.businessMonthResult);
export const selectBusinessMonthChoices = createSelector(selectBusinessMonthState, state => state.businessMonthChoices);
export const selectBusinessMonth = createSelector(selectBusinessMonthState, state => state.businessMonth);
