import {
    CountryCode,
    CountryCodeResult,
    initCountryCode,
    initCountryCodeResult,
    initCountryCodes
} from '@app/shared/models/country-code.model';

export interface CountryCodeState {
    countryCodeResult: CountryCodeResult;
    countryCodes: CountryCode[];
    countryCode: CountryCode;
}

export const initState: CountryCodeState = {
    countryCode: initCountryCode,
    countryCodes: initCountryCodes,
    countryCodeResult: initCountryCodeResult,
};
