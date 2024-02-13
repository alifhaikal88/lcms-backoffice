import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedContributorsSuccessAction,
    findContributorByIdSuccessAction,
    findContributorByUuidSuccessAction,
    findContributorBeneficiariesSuccessAction
} from "@app/registry/contributors/state/contributor.action";
import {initState, ContributorState} from "@app/registry/contributors/state/contributor.state";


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
);

export function contributorReducer(state: ContributorState | undefined, action: Action) {
    return reducer(state, action);
}
