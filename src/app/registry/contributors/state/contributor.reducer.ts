import {Action, createReducer, on} from '@ngrx/store';
import {initState, ContributorState} from "@app/registry/contributors/state/contributor.state";
import {
    findContributorBeneficiariesSuccessAction,
    findContributorByIdSuccessAction, findContributorByUuidSuccessAction,
    findPagedContributorsSuccessAction, lookupContributorsSuccessAction
} from "@app/registry/contributors/state/contributor.action";


const reducer = createReducer(
    initState,
    on(findPagedContributorsSuccessAction, (state, result) => {
        return {...state, contributorResult: result};
    }),
    on(findContributorByIdSuccessAction, (state, contributor) => {
        return {...state, contributor: {...contributor}};
    }),
    on(findContributorByUuidSuccessAction, (state, contributor) => {
        return {...state, contributor: {...contributor}};
    }),
    on(findContributorBeneficiariesSuccessAction, (state, {beneficiaries}) => {
        return {...state, contributorBeneficiaries: beneficiaries};
    }),
    on(lookupContributorsSuccessAction, (state, {choices}) => {
        return {...state, contributorChoices: choices};
    }),
);

export function contributorReducer(state: ContributorState | undefined, action: Action) {
    return reducer(state, action);
}
