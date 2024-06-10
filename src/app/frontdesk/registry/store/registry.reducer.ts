import {Action, createReducer, on} from '@ngrx/store';
import {initState, RegistryState} from "@app/frontdesk/registry/store/registry.state";
import {
    findContributorAccountByUuidSuccessAction,
    findContributorByIdSuccessAction,
    findContributorByUuidSuccessAction, findContributorServiceByUuidSuccessAction, findContributorServicesSuccessAction,
    findPagedContributorsSuccessAction,
    lookupContributionRevisionTrackerByRevisionNoSuccessAction,
    lookupContributionRevisionTrackersByMilitaryIdSuccessAction
} from "@app/frontdesk/registry/store/registry.action";
import {findContributorAccountsSuccessAction} from "@app/registry/contributors/store/contributor.action";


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
    on(findContributorServicesSuccessAction, (state, {services}) => {
        return {...state, contributorServices: services};
    }),
    on(findContributorServiceByUuidSuccessAction, (state, contributorService) => {
        return {...state, contributorService: contributorService};
    }),
    on(findContributorAccountsSuccessAction, (state, {accounts}) => {
        return {...state, contributorAccounts: accounts};
    }),
    on(findContributorAccountByUuidSuccessAction, (state, contributorAccount) => {
        return {...state, contributorAccount: contributorAccount};
    }),
    on(lookupContributionRevisionTrackerByRevisionNoSuccessAction, (state, tracker) => {
        return {...state, contributionRevisionTracker: tracker};
    }),
    on(lookupContributionRevisionTrackersByMilitaryIdSuccessAction, (state, {trackers}) => {
        return {...state, contributionRevisionTrackers: trackers};
    }),
);

export function registryReducer(state: RegistryState | undefined, action: Action) {
    return reducer(state, action);
}
