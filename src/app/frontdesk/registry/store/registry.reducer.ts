import {Action, createReducer, on} from '@ngrx/store';
import {initState, RegistryState} from "@app/frontdesk/registry/store/registry.state";
import {
    findContributorAccountByUuidSuccessAction, findContributorByIdSuccessAction, findContributorByUuidSuccessAction,
    findPagedContributorAccountsSuccessAction, findPagedContributorsSuccessAction
} from "@app/frontdesk/registry/store/registry.action";
import {findContributorAccountsSuccessAction} from "@app/registry/contributors/state/contributor.action";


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
    on(findContributorAccountsSuccessAction, (state, {accounts}) => {
        return {...state, contributorAccounts: accounts};
    }),
    on(findContributorAccountByUuidSuccessAction, (state, contributorAccount) => {
        return {...state, contributorAccount: contributorAccount};
    }),
);

export function registryReducer(state: RegistryState | undefined, action: Action) {
    return reducer(state, action);
}
