import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectRankCodeState = createSelector(selectRegistryModuleState, state => state.rankCodeState);
export const selectRankCodeResult = createSelector(selectRankCodeState, state => state.rankCodeResult);
export const selectRankCodes = createSelector(selectRankCodeState, state => state.rankCodes);
export const selectRankCode = createSelector(selectRankCodeState, state => state.rankCode);
