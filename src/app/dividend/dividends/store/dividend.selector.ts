import {createSelector} from '@ngrx/store';
import {selectDividendModuleState} from '@app/dividend/dividend.state';

export const selectDividendState = createSelector(selectDividendModuleState, state => state.dividendState);
export const selectDividendResult = createSelector(selectDividendState, state => state.dividendResult);
export const selectDividend = createSelector(selectDividendState, state => state.dividend);
