import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';
import {CountryCodeState} from '@app/common/country-codes/state/country-code.state';
import {StateCodeState} from '@app/common/state-codes/state/state-code.state';
import {countryCodeReducer} from '@app/common/country-codes/state/country-code.reducer';
import {stateCodeReducer} from '@app/common/state-codes/state/state-code.reducer';

export const FEATURE_NAME = 'common';
export const selectCommonState = createFeatureSelector<CommonState>(
    FEATURE_NAME
);

export const reducers: ActionReducerMap<CommonState> = {
    countryCodeState: countryCodeReducer,
    stateCodeState: stateCodeReducer,
};

export interface CommonState {
    countryCodeState: CountryCodeState;
    stateCodeState: StateCodeState;
}
