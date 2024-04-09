import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ContributorAccountResult} from '@app/shared/models/contributor-account.model';
import {ContributorAccountCandidateResult} from "@app/shared/models/contributor-account-candidate.model";

export const FIND_PAGED_CONTRIBUTOR_ACCOUNT_CANDIDATES = '[ContributorAccountCandidate] Find Paged Contributor Account Candidates';
export const FIND_PAGED_CONTRIBUTOR_ACCOUNT_CANDIDATES_SUCCESS = '[ContributorAccountCandidate] Find Paged Contributor Account Candidates Success';
export const FIND_PAGED_CONTRIBUTOR_ACCOUNT_CANDIDATES_ERROR = '[ContributorAccountCandidate] Find Paged Contributor Account Candidates Error';


export const findPagedContributorAccountCandidatesAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNT_CANDIDATES,
    props<{ year: number, page: number }>());

export const findPagedContributorAccountCandidatesSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNT_CANDIDATES_SUCCESS,
    props<ContributorAccountCandidateResult>());

export const findPagedContributorAccountCandidatesErrorAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNT_CANDIDATES_ERROR,
    props<ApplicationError>());

