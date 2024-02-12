import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Contributor, ContributorResult} from "@app/shared/models/contributor.model";

export const FIND_PAGED_CONTRIBUTORS = '[Contributor] Find Paged Contributors';
export const FIND_PAGED_CONTRIBUTORS_SUCCESS = '[Contributor] Find Paged Contributors Success';
export const FIND_PAGED_CONTRIBUTORS_ERROR = '[Contributor] Find Paged Contributors Error';
export const LOOKUP_CONTRIBUTORS = '[Contributor] Lookup Paged Contributors';
export const LOOKUP_CONTRIBUTORS_SUCCESS = '[Contributor] Lookup Paged Contributors Success';
export const LOOKUP_CONTRIBUTORS_ERROR = '[Contributor] Lookup Paged Contributors Error';
export const FIND_CONTRIBUTOR_BY_ID = '[Contributor] Find Contributor By Id ';
export const FIND_CONTRIBUTOR_BY_ID_SUCCESS = '[Contributor] Find Contributor By Id Success';
export const FIND_CONTRIBUTOR_BY_ID_ERROR = '[Contributor] Find Contributor By Id Error';
export const FIND_CONTRIBUTOR_BY_UUID = '[Contributor] Find Contributor By Uuid ';
export const FIND_CONTRIBUTOR_BY_UUID_SUCCESS = '[Contributor] Find Contributor By Uuid Success';
export const FIND_CONTRIBUTOR_BY_UUID_ERROR = '[Contributor] Find Contributor By Uuid Error';
export const UPDATE_CONTRIBUTOR = '[Contributor] Update Contributor';
export const UPDATE_CONTRIBUTOR_SUCCESS = '[Contributor] Update Contributor Success';
export const UPDATE_CONTRIBUTOR_ERROR = '[Contributor] Update Contributor Error';
// business


// navigate
export const NAVIGATE_TO_CONTRIBUTOR = '[Contributor] Navigate to Contributor';
export const NAVIGATE_TO_CONTRIBUTORS = '[Contributor] Navigate to Contributor';

export const findPagedContributorsAction = createAction(
    FIND_PAGED_CONTRIBUTORS,
    props<{ filter: string, page: number }>());

export const findPagedContributorsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTORS_SUCCESS,
    props<ContributorResult>());

export const findPagedContributorsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTORS_ERROR,
    props<ApplicationError>());
export const lookupContributorsAction = createAction(
    LOOKUP_CONTRIBUTORS,
    props<{ filter: string }>());

export const lookupContributorsSuccessAction = createAction(
    LOOKUP_CONTRIBUTORS_SUCCESS,
    props<{ choices: Contributor[] }>());

export const lookupContributorsErrorAction = createAction(
    LOOKUP_CONTRIBUTORS_ERROR,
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

export const updateContributorAction = createAction(
    UPDATE_CONTRIBUTOR,
    props<Contributor>());

export const updateContributorSuccessAction = createAction(
    UPDATE_CONTRIBUTOR_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributorErrorAction = createAction(
    UPDATE_CONTRIBUTOR_ERROR,
    props<ApplicationError>());


// related


// navigate
export const navigateToContributorAction = createAction(
    NAVIGATE_TO_CONTRIBUTOR,
    props<{ id: number }>());

export const navigateToContributorsAction = createAction(
    NAVIGATE_TO_CONTRIBUTORS);
