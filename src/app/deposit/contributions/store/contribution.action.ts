import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ApplicationSuccess} from '@app/shared/models/application-success.model';
import {Contribution, ContributionResult} from "@app/shared/models/contribution.model";

export const FIND_PAGED_CONTRIBUTIONS = '[Contribution] Find Paged Contributions';
export const FIND_PAGED_CONTRIBUTIONS_SUCCESS = '[Contribution] Find Paged Contributions Success';
export const FIND_PAGED_CONTRIBUTIONS_ERROR = '[Contribution] Find Paged Contributions Error';
export const FIND_CONTRIBUTION_BY_ID = '[Contribution] Find Contribution By Id ';
export const FIND_CONTRIBUTION_BY_ID_SUCCESS = '[Contribution] Find Contribution By Id Success';
export const FIND_CONTRIBUTION_BY_ID_ERROR = '[Contribution] Find Contribution By Id Error';
export const UPDATE_CONTRIBUTION = '[Contribution] Update Contribution';
export const UPDATE_CONTRIBUTION_SUCCESS = '[Contribution] Update Contribution Success';
export const UPDATE_CONTRIBUTION_ERROR = '[Contribution] Update Contribution Error';
// business


// navigate
export const NAVIGATE_TO_CONTRIBUTION = '[Contribution] Navigate to Contribution';
export const NAVIGATE_TO_CONTRIBUTIONS = '[Contribution] Navigate to Contribution';

export const findPagedContributionsAction = createAction(
    FIND_PAGED_CONTRIBUTIONS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedContributionsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTIONS_SUCCESS,
    props<ContributionResult>());

export const findPagedContributionsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTIONS_ERROR,
    props<ApplicationError>());

export const findContributionByIdAction = createAction(
    FIND_CONTRIBUTION_BY_ID,
    props<{ id: number }>());

export const findContributionByIdSuccessAction = createAction(
    FIND_CONTRIBUTION_BY_ID_SUCCESS,
    props<Contribution>());

export const findContributionByIdErrorAction = createAction(
    FIND_CONTRIBUTION_BY_ID_ERROR,
    props<ApplicationError>());

export const updateContributionAction = createAction(
    UPDATE_CONTRIBUTION,
    props<Contribution>());

export const updateContributionSuccessAction = createAction(
    UPDATE_CONTRIBUTION_SUCCESS,
    props<ApplicationSuccess>());

export const updateContributionErrorAction = createAction(
    UPDATE_CONTRIBUTION_ERROR,
    props<ApplicationError>());


// related


// navigate
export const navigateToContributionAction = createAction(
    NAVIGATE_TO_CONTRIBUTION,
    props<{ id: number }>());

export const navigateToContributionsAction = createAction(
    NAVIGATE_TO_CONTRIBUTIONS);
