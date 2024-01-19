import {
    CountryCode,
    CountryCodeResult,
    initCountryCodeResultState,
    initCountryCodesState,
    initCountryCodeState
} from '@app/shared/models/country-code.model';

export interface CountryCodeState {
    countryCodeResult: CountryCodeResult;
    countryCodes: CountryCode[];
    countryCode: CountryCode;
}


export const initState: CountryCodeState = {
    countryCode: initCountryCodeState,
    countryCodes: initCountryCodesState,
    countryCodeResult: initCountryCodeResultState,
};
