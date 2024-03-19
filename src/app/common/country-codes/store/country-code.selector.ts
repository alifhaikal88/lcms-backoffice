import {createSelector} from '@ngrx/store';
import {selectCommonModuleState} from '@app/common/common.state';

export const selectCountryCodeState = createSelector(selectCommonModuleState, state => state.countryCodeState);
export const selectCountryCodeResult = createSelector(selectCountryCodeState, state => state.countryCodeResult);
export const selectCountryCodes = createSelector(selectCountryCodeState, state => state.countryCodes);
export const selectCountryCode = createSelector(selectCountryCodeState, state => state.countryCode);
