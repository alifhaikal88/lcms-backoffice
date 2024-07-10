import {Action, createReducer, on} from '@ngrx/store';
import {ContributorState, initState} from "@app/registry/contributors/store/contributor.state";
import {
    findContributionsSuccessAction,
    findContributorAccountsSuccessAction,
    findContributorBeneficiariesSuccessAction,
    findContributorByIdSuccessAction,
    findContributorByUuidSuccessAction,
    findContributorServicesSuccessAction, findPagedContributorAuditsSuccessAction,
    findPagedContributorsSuccessAction,
    lookupContributorsSuccessAction
} from "@app/registry/contributors/store/contributor.action";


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
    on(lookupContributorsSuccessAction, (state, {choices}) => {
        return {...state, contributorChoices: choices};
    }),
    on(findContributorAccountsSuccessAction, (state, {accounts}) => {
        return {...state, contributorAccounts: accounts};
    }),
    on(findContributorServicesSuccessAction, (state, {services}) => {
        return {...state, contributorServices: services};
    }),
    on(findPagedContributorAuditsSuccessAction, (state, result) => {
        return {...state, contributorAuditResult: result};
    }),
    on(findContributorBeneficiariesSuccessAction, (state, {beneficiaries}) => {
        return {...state, contributorBeneficiaries: beneficiaries};
    }),
    on(findContributionsSuccessAction, (state, {contributions}) => {
        return {...state, contributions: contributions};
    }),
);

export function contributorReducer(state: ContributorState | undefined, action: Action) {
    return reducer(state, action);
}
