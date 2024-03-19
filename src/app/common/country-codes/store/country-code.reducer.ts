import {Action, createReducer, on} from '@ngrx/store';
import {
    findCountryCodeByCodeSuccessAction,
    findCountryCodesSuccessAction,
    findPagedCountryCodesSuccessAction
} from '@app/common/country-codes/store/country-code.action';
import {CountryCodeState, initState} from '@app/common/country-codes/store/country-code.state';


const reducer = createReducer(
    initState,
    on(findPagedCountryCodesSuccessAction, (state, result) => {
        return {...state, countryCodeResult: result};
    }),
    on(findCountryCodeByCodeSuccessAction, (state, countrycode) => {
        return {...state, countrycode};
    }),
    on(findCountryCodesSuccessAction, (state, {countryCodes}) => {
        return {...state, countryCodes};
    }),
);

export function countryCodeReducer(state: CountryCodeState | undefined, action: Action) {
    return reducer(state, action);
}
