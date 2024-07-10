import {Action, createReducer, on} from '@ngrx/store';
import {
    findContributorAccountsSuccessAction,
    findContributorServiceByUuidSuccessAction,
    findPagedContributorServiceAuditsSuccessAction,
    findPagedContributorServicesSuccessAction,
    lookupContributorServicesSuccessAction
} from '@app/registry/contributor-services/store/contributor-service.action';
import {ContributorServiceState, initState} from '@app/registry/contributor-services/store/contributor-service.state';


const reducer = createReducer(
    initState,
    on(findPagedContributorServicesSuccessAction, (state, result) => {
        return {...state, contributorServiceResult: result};
    }),
    on(findContributorServiceByUuidSuccessAction, (state, contributorService) => {
        return {...state, contributorService: contributorService};
    }),
    on(findContributorAccountsSuccessAction, (state, {accounts}) => {
        return {...state, contributorAccounts: accounts};
    }),
    on(lookupContributorServicesSuccessAction, (state, {choices}) => {
        return {...state, contributorServiceChoices: choices};
    }),
    on(findPagedContributorServiceAuditsSuccessAction, (state, result) => {
        return {...state, contributorServiceAuditResult: result};
    }),
);

export function contributorServiceReducer(state: ContributorServiceState | undefined, action: Action) {
    return reducer(state, action);
}
