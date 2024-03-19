import {Action, createReducer, on} from '@ngrx/store';
import {
    findEligibilityCodeByCodeSuccessAction,
    findPagedEligibilityCodesSuccessAction,
    lookupEligibilityCodesSuccessAction
} from '@app/withdrawal/eligibility-codes/store/eligibility-code.action';
import {EligibilityCodeState, initState} from '@app/withdrawal/eligibility-codes/store/eligibility-code.state';


const reducer = createReducer(
    initState,
    on(findPagedEligibilityCodesSuccessAction, (state, result) => {
        return {...state, eligibilityCodeResult: result};
    }),
    on(findEligibilityCodeByCodeSuccessAction, (state, eligibilityCode) => {
        return {...state, eligibilityCode};
    }),
    on(lookupEligibilityCodesSuccessAction, (state, {choices}) => {
        return {...state, eligibilityCodeChoices: choices};
    }),
);

export function eligibilityCodeReducer(state: EligibilityCodeState | undefined, action: Action) {
    return reducer(state, action);
}
