import {Action, createReducer, on} from '@ngrx/store';
import {
    findContributionCodeByCodeSuccessAction,
    findContributionCodesSuccessAction,
    findPagedContributionCodesSuccessAction
} from '@app/registry/contribution-codes/state/contribution-code.action';
import {ContributionCodeState, initState} from '@app/registry/contribution-codes/state/contribution-code.state';


const reducer = createReducer(
    initState,
    on(findPagedContributionCodesSuccessAction, (state, result) => {
        return {...state, contributionCodeResult: result};
    }),
    on(findContributionCodeByCodeSuccessAction, (state, contributionCode) => {
        return {...state, contributionCode};
    }),
    on(findContributionCodesSuccessAction, (state, {contributionCodes}) => {
        return {...state, contributionCodes};
    }),
);

export function contributionCodeReducer(state: ContributionCodeState | undefined, action: Action) {
    return reducer(state, action);
}
