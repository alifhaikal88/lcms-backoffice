import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ContributorAccount, ContributorAccountResult} from '@app/shared/models/contributor-account.model';
import {Contributor, ContributorResult} from "@app/shared/models/contributor.model";
import {ContributionRevisionTracker} from "@app/shared/models/contribution-revision-tracker.model";

// contributor
export const FIND_PAGED_CONTRIBUTORS = '[Registry] Find Paged Contributors';
export const FIND_PAGED_CONTRIBUTORS_SUCCESS = '[Registry] Find Paged Contributors Success';
export const FIND_PAGED_CONTRIBUTORS_ERROR = '[Registry] Find Paged Contributors Error';
export const FIND_CONTRIBUTOR_BY_ID = '[Registry] Find Contributor By Id ';
export const FIND_CONTRIBUTOR_BY_ID_SUCCESS = '[Registry] Find Contributor By Id Success';
export const FIND_CONTRIBUTOR_BY_ID_ERROR = '[Registry] Find Contributor By Id Error';
export const FIND_CONTRIBUTOR_BY_UUID = '[Registry] Find Contributor By Uuid ';
export const FIND_CONTRIBUTOR_BY_UUID_SUCCESS = '[Registry] Find Contributor By Uuid Success';
export const FIND_CONTRIBUTOR_BY_UUID_ERROR = '[Registry] Find Contributor By Uuid Error';


// contributor account
export const FIND_PAGED_CONTRIBUTOR_ACCOUNTS = '[Registry] Find Paged Contributor Accounts';
export const FIND_PAGED_CONTRIBUTOR_ACCOUNTS_SUCCESS = '[Registry] Find Paged Contributor Accounts Success';
export const FIND_PAGED_CONTRIBUTOR_ACCOUNTS_ERROR = '[Registry] Find Paged Contributor Accounts Error';
export const FIND_CONTRIBUTOR_ACCOUNT_BY_UUID = '[Registry] Find Contributor Account By Code';
export const FIND_CONTRIBUTOR_ACCOUNT_BY_UUID_SUCCESS = '[Registry] Find Contributor Account By Code Success';
export const FIND_CONTRIBUTOR_ACCOUNT_BY_UUID_ERROR = '[Registry] Find Contributor Account By Code Error';

// tracker
export const LOOKUP_CONTRIBUTION_REVISION_TRACKER_BY_CONTRIBUTION_REVISION_NO = '[ContributionRevision]Lookup ContributionRevision Tracker';
export const LOOKUP_CONTRIBUTION_REVISION_TRACKER_BY_CONTRIBUTION_REVISION_NO_SUCCESS = '[ContributionRevision]Lookup ContributionRevision Tracker Success';
export const LOOKUP_CONTRIBUTION_REVISION_TRACKER_BY_CONTRIBUTION_REVISION_NO_ERROR = '[ContributionRevision]Lookup ContributionRevision Tracker Error';

export const LOOKUP_CONTRIBUTION_REVISION_TRACKERS_BY_MILITARY_ID = '[ContributionRevision]Lookup ContributionRevision Trackers bY military id';
export const LOOKUP_CONTRIBUTION_REVISION_TRACKERS_BY_MILITARY_ID_SUCCESS = '[ContributionRevision]Lookup ContributionRevision Trackers bY military idSuccess';
export const LOOKUP_CONTRIBUTION_REVISION_TRACKERS_BY_MILITARY_ID_ERROR = '[ContributionRevision]Lookup ContributionRevision Trackers  bY military idError';





// contributor

export const findPagedContributorsAction = createAction(
    FIND_PAGED_CONTRIBUTORS,
    props<{ filter: string, page: number }>());

export const findPagedContributorsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTORS_SUCCESS,
    props<ContributorResult>());

export const findPagedContributorsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTORS_ERROR,
    props<ApplicationError>());

export const findContributorByIdAction = createAction(
    FIND_CONTRIBUTOR_BY_ID,
    props<{ id: number }>());

export const findContributorByIdSuccessAction = createAction(
    FIND_CONTRIBUTOR_BY_ID_SUCCESS,
    props<Contributor>());

export const findContributorByIdErrorAction = createAction(
    FIND_CONTRIBUTOR_BY_ID_ERROR,
    props<ApplicationError>());

export const findContributorByUuidAction = createAction(
    FIND_CONTRIBUTOR_BY_UUID,
    props<{ uuid: string }>());

export const findContributorByUuidSuccessAction = createAction(
    FIND_CONTRIBUTOR_BY_UUID_SUCCESS,
    props<Contributor>());

export const findContributorByUuidErrorAction = createAction(
    FIND_CONTRIBUTOR_BY_UUID_ERROR,
    props<ApplicationError>());


// contributor account

export const findPagedContributorAccountsAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNTS,
    props<Contributor>());

export const findPagedContributorAccountsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNTS_SUCCESS,
    props<ContributorAccountResult>());

export const findPagedContributorAccountsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNTS_ERROR,
    props<ApplicationError>());

export const findContributorAccountByUuidAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_BY_UUID,
    props<{ uuid: string }>());

export const findContributorAccountByUuidSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_BY_UUID_SUCCESS,
    props<ContributorAccount>());

export const findContributorAccountByUuidErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_BY_UUID_ERROR,
    props<ApplicationError>());


// tracker

export const lookupContributionRevisionTrackerByContributionRevisionNoAction = createAction(
    LOOKUP_CONTRIBUTION_REVISION_TRACKER_BY_CONTRIBUTION_REVISION_NO,
    props<{ revisionNo: string }>());


export const lookupContributionRevisionTrackerByContributionRevisionNoSuccessAction = createAction(
    LOOKUP_CONTRIBUTION_REVISION_TRACKER_BY_CONTRIBUTION_REVISION_NO_SUCCESS,
    props<ContributionRevisionTracker>());

export const lookupContributionRevisionTrackerByContributionRevisionNoErrorAction = createAction(
    LOOKUP_CONTRIBUTION_REVISION_TRACKER_BY_CONTRIBUTION_REVISION_NO_ERROR,
    props<ApplicationError>());

export const lookupContributionRevisionTrackersByMilitaryIdAction = createAction(
    LOOKUP_CONTRIBUTION_REVISION_TRACKERS_BY_MILITARY_ID,
    props<{ militaryId: string }>());


export const lookupContributionRevisionTrackersByMilitaryIdSuccessAction = createAction(
    LOOKUP_CONTRIBUTION_REVISION_TRACKERS_BY_MILITARY_ID_SUCCESS,
    props<{ trackers: ContributionRevisionTracker[] }>());

export const lookupContributionRevisionTrackersByMilitaryIdErrorAction = createAction(
    LOOKUP_CONTRIBUTION_REVISION_TRACKERS_BY_MILITARY_ID_ERROR,
    props<ApplicationError>());

