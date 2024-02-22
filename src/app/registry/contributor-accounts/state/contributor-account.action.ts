import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ContributorAccount, ContributorAccountResult} from '@app/shared/models/contributor-account.model';

export const FIND_PAGED_CONTRIBUTOR_ACCOUNTS = '[ContributorAccount] Find Paged Contributor Accounts';
export const FIND_PAGED_CONTRIBUTOR_ACCOUNTS_SUCCESS = '[ContributorAccount] Find Paged Contributor Accounts Success';
export const FIND_PAGED_CONTRIBUTOR_ACCOUNTS_ERROR = '[ContributorAccount] Find Paged Contributor Accounts Error';
export const FIND_CONTRIBUTOR_ACCOUNTS = '[ContributorAccount] Find Contributor Accounts';
export const FIND_CONTRIBUTOR_ACCOUNTS_SUCCESS = '[ContributorAccount] Find Contributor Accounts Success';
export const FIND_CONTRIBUTOR_ACCOUNTS_ERROR = '[ContributorAccount] Find Contributor Accounts Error';
export const FIND_CONTRIBUTOR_ACCOUNT_BY_UUID = '[ContributorAccount] Find Contributor Account By Code';
export const FIND_CONTRIBUTOR_ACCOUNT_BY_UUID_SUCCESS = '[ContributorAccount] Find Contributor Account By Code Success';
export const FIND_CONTRIBUTOR_ACCOUNT_BY_UUID_ERROR = '[ContributorAccount] Find Contributor Account By Code Error';

export const findPagedContributorAccountsAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNTS,
    props<{ filter: string, page: number }>());

export const findPagedContributorAccountsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNTS_SUCCESS,
    props<ContributorAccountResult>());

export const findPagedContributorAccountsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNTS_ERROR,
    props<ApplicationError>());


export const findContributorAccountsAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNTS,
    props<{ filter: string }>());

export const findContributorAccountsSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNTS_SUCCESS,
    props<{ contributorAccounts: ContributorAccount[] }>());

export const findContributorAccountsErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNTS_ERROR,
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
