import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ContributorEntryResult} from '@app/shared/models/contributor-entry.model';
import {ContributorStatement} from "@app/shared/models/contributor-statement.model";

export const FIND_PAGED_EXEMPTION_CLAIM_ENTRIES = '[ContributorEntry] Find Paged Exemption Claim Entry';
export const FIND_PAGED_EXEMPTION_CLAIM_ENTRIES_SUCCESS = '[ContributorEntry] Find Paged Exemption Claim Entry Success';
export const FIND_PAGED_EXEMPTION_CLAIM_ENTRIES_ERROR = '[ContributorEntry] Find Paged Exemption Claim Entry Error';

// projection
export const FIND_EXEMPTION_CLAIM_STATEMENTS = '[Contributor] Find Contributor Stmt';
export const FIND_EXEMPTION_CLAIM_STATEMENTS_SUCCESS = '[Contributor] Find Contributor Stmt Success';
export const FIND_EXEMPTION_CLAIM_STATEMENTS_ERROR = '[Contributor] Find Contributor Stmt Error';


export const findPagedContributorEntriesAction = createAction(
    FIND_PAGED_EXEMPTION_CLAIM_ENTRIES,
    props<{ filter: string, page: number }>());

export const findPagedContributorEntriesSuccessAction = createAction(
    FIND_PAGED_EXEMPTION_CLAIM_ENTRIES_SUCCESS,
    props<ContributorEntryResult>());

export const findPagedContributorEntriesErrorAction = createAction(
    FIND_PAGED_EXEMPTION_CLAIM_ENTRIES_ERROR,
    props<ApplicationError>());

// projection
export const findContributorStatementsSuccessAction = createAction(
    FIND_EXEMPTION_CLAIM_STATEMENTS_SUCCESS,
    props<{ statements: ContributorStatement[] }>());

export const findContributorStatementsErrorAction = createAction(
    FIND_EXEMPTION_CLAIM_STATEMENTS_ERROR,
    props<ApplicationError>());


