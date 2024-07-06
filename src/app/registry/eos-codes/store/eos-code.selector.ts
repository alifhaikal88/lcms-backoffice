import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from "@app/registry/registry.state";

export const selectEosCodeState = createSelector(selectRegistryModuleState, state => state.eosCodeState);
export const selectEosCodeResult = createSelector(selectEosCodeState, state => state.eosCodeResult);
export const selectEosCodeChoices = createSelector(selectEosCodeState, state => state.eosCodeChoices);
export const selectEosCode = createSelector(selectEosCodeState, state => state.eosCode);
