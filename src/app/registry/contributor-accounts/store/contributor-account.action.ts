import {createAction, props} from '@ngrx/store';
import {ApplicationError} from '@app/shared/models/application-error.model';
import {ContributorAccount, ContributorAccountResult} from '@app/shared/models/contributor-account.model';
import {ContributorAccountEntry} from "@app/shared/models/contributor-account-entry.model";
import {
    ContributorAccountMonthlyClosingBalance
} from "@app/shared/models/contributor-account-monthly-closing-balance.model";
import {
    ContributorAccountYearlyClosingBalance
} from "@app/shared/models/contributor-account-yearly-closing-balance.model";
import {ContributorAccountStatus} from "@app/shared/models/contributor-account-status.enum";
import {Withdrawal} from "@app/shared/models/withdrawal.model";
import {ContributorAccountAuditResult} from "@app/shared/models/contributor-account-audit.model";
import {ApplicationSuccess} from "@app/shared/models/application-success.model";
import {ContributionInstruction} from "@app/shared/models/contribution-instruction.model";

export const FIND_PAGED_CONTRIBUTOR_ACCOUNTS = '[ContributorAccount] Find Paged Contributor Accounts';
export const FIND_PAGED_CONTRIBUTOR_ACCOUNTS_SUCCESS = '[ContributorAccount] Find Paged Contributor Accounts Success';
export const FIND_PAGED_CONTRIBUTOR_ACCOUNTS_ERROR = '[ContributorAccount] Find Paged Contributor Accounts Error';
export const FIND_PAGED_PREDORMANT_CONTRIBUTOR_ACCOUNTS = '[ContributorAccount] Find Paged Predormant Contributor Accounts';
export const FIND_PAGED_PREDORMANT_CONTRIBUTOR_ACCOUNTS_SUCCESS = '[ContributorAccount] Find Paged Predormant Contributor Accounts Success';
export const FIND_PAGED_PREDORMANT_CONTRIBUTOR_ACCOUNTS_ERROR = '[ContributorAccount] Find Paged Predormant  Contributor Accounts Error';
export const FIND_PAGED_DORMANT_CONTRIBUTOR_ACCOUNTS = '[ContributorAccount] Find DPaged ormant Contributor Accounts';
export const FIND_PAGED_DORMANT_CONTRIBUTOR_ACCOUNTS_SUCCESS = '[ContributorAccount] Find Paged Dormant Contributor Accounts Success';
export const FIND_PAGED_DORMANT_CONTRIBUTOR_ACCOUNTS_ERROR = '[ContributorAccount] Find Paged Dormant Contributor Accounts Error';


export const LOOKUP_CONTRIBUTOR_ACCOUNTS = '[ContributorAccount] Lookup Contributor Accounts';
export const LOOKUP_CONTRIBUTOR_ACCOUNTS_SUCCESS = '[ContributorAccount] Lookup Contributor Accounts Success';
export const LOOKUP_CONTRIBUTOR_ACCOUNTS_ERROR = '[ContributorAccount] Lookup Contributor Accounts Error';
export const FIND_CONTRIBUTOR_ACCOUNT_BY_UUID = '[ContributorAccount] Find Contributor Account By Code';
export const FIND_CONTRIBUTOR_ACCOUNT_BY_UUID_SUCCESS = '[ContributorAccount] Find Contributor Account By Code Success';
export const FIND_CONTRIBUTOR_ACCOUNT_BY_UUID_ERROR = '[ContributorAccount] Find Contributor Account By Code Error';

// related
// withdrawals
export const FIND_WITHDRAWALS = '[ContributorAccount] Find withdrawals';
export const FIND_WITHDRAWALS_SUCCESS = '[ContributorAccount] Find withdrawals success';
export const FIND_WITHDRAWALS_ERROR = '[ContributorAccount] Find withdrawals error';

// contribution instructions
export const FIND_CONTRIBUTION_INSTRUCTIONS = '[ContributorAccount] Find contribution_instructions';
export const FIND_CONTRIBUTION_INSTRUCTIONS_SUCCESS = '[ContributorAccount] Find contribution_instructions success';
export const FIND_CONTRIBUTION_INSTRUCTIONS_ERROR = '[ContributorAccount] Find contribution_instructions error';

// current entries
export const FIND_CURRENT_CONTRIBUTOR_ACCOUNT_ENTRIES = '[ContributorAccount] Find Current Contributor Account Entries';
export const FIND_CURRENT_CONTRIBUTOR_ACCOUNT_ENTRIES_SUCCESS = '[ContributorAccount] Find Current Contributor Account Entries Success';
export const FIND_CURRENT_CONTRIBUTOR_ACCOUNT_ENTRIES_ERROR = '[ContributorAccount] Find Current Contributor Account Entries Error';

// audits
export const FIND_PAGED_CONTRIBUTOR_ACCOUNT_AUDITS = '[ContributorAccount] Find Contributor Account Audit';
export const FIND_PAGED_CONTRIBUTOR_ACCOUNT_AUDITS_SUCCESS = '[ContributorAccount] Find Contributor Account Audit  Success';
export const FIND_PAGED_CONTRIBUTOR_ACCOUNT_AUDITS_ERROR = '[ContributorAccount] Find Contributor Account Audit  Error';

// yearly entries
export const FIND_YEARLY_CONTRIBUTOR_ACCOUNT_ENTRIES = '[ContributorAccount] Find Yearly Contributor Account Entries';
export const FIND_YEARLY_CONTRIBUTOR_ACCOUNT_ENTRIES_SUCCESS = '[ContributorAccount] Find Yearly Contributor Account Entries Success';
export const FIND_YEARLY_CONTRIBUTOR_ACCOUNT_ENTRIES_ERROR = '[ContributorAccount] Find Yearly Contributor Account Entries Error';

// monthly closing balance
export const FIND_CONTRIBUTOR_ACCOUNT_MONTHLY_CLOSING_BALANCE = '[ContributorAccount] Find Monthly Contributor Account Entries';
export const FIND_CONTRIBUTOR_ACCOUNT_MONTHLY_CLOSING_BALANCE_SUCCESS = '[ContributorAccount] Find Monthly Contributor Account Entries Success';
export const FIND_CONTRIBUTOR_ACCOUNT_MONTHLY_CLOSING_BALANCE_ERROR = '[ContributorAccount] Find Monthly Contributor Account Entries Error';

// yearly closing balance
export const FIND_CONTRIBUTOR_ACCOUNT_YEARLY_CLOSING_BALANCE = '[ContributorAccount] Find Yearly Contributor Account Entries';
export const FIND_CONTRIBUTOR_ACCOUNT_YEARLY_CLOSING_BALANCE_SUCCESS = '[ContributorAccount] Find Yearly Contributor Account Entries Success';
export const FIND_CONTRIBUTOR_ACCOUNT_YEARLY_CLOSING_BALANCE_ERROR = '[ContributorAccount] Find Yearly Contributor Account Entries Error';

// revise
export const REVISE_CONTRIBUTOR_ACCOUNT = '[ContributorAccount] Revise Contributor Account ';
export const REVISE_CONTRIBUTOR_ACCOUNT_SUCCESS = '[ContributorAccount] Revise Contributor Account Success';
export const REVISE_CONTRIBUTOR_ACCOUNT_ERROR = '[ContributorAccount] Revise Contributor Account  Error';


export const findPagedContributorAccountsAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNTS,
    props<{ filter: string, accountStatus: ContributorAccountStatus, limit: number, page: number }>());

export const findPagedContributorAccountsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNTS_SUCCESS,
    props<ContributorAccountResult>());

export const findPagedContributorAccountsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNTS_ERROR,
    props<ApplicationError>());

export const findPagedPredormantContributorAccountsAction = createAction(
    FIND_PAGED_PREDORMANT_CONTRIBUTOR_ACCOUNTS,
    props<{ filter: string, limit: number, page: number }>());


export const findPagedPredormantContributorAccountsSuccessAction = createAction(
    FIND_PAGED_PREDORMANT_CONTRIBUTOR_ACCOUNTS_SUCCESS,
    props<ContributorAccountResult>());

export const findPagedPredormantContributorAccountsErrorAction = createAction(
    FIND_PAGED_PREDORMANT_CONTRIBUTOR_ACCOUNTS_ERROR,
    props<ApplicationError>());

export const findPagedDormantContributorAccountsAction = createAction(
    FIND_PAGED_DORMANT_CONTRIBUTOR_ACCOUNTS,
    props<{ filter: string, limit: number, page: number }>());

export const findPagedDormantContributorAccountsSuccessAction = createAction(
    FIND_PAGED_DORMANT_CONTRIBUTOR_ACCOUNTS_SUCCESS,
    props<ContributorAccountResult>());

export const findPagedDormantContributorAccountsErrorAction = createAction(
    FIND_PAGED_DORMANT_CONTRIBUTOR_ACCOUNTS_ERROR,
    props<ApplicationError>());

export const lookupContributorAccountsAction = createAction(
    LOOKUP_CONTRIBUTOR_ACCOUNTS,
    props<{ filter: string }>());

export const lookupContributorAccountsSuccessAction = createAction(
    LOOKUP_CONTRIBUTOR_ACCOUNTS_SUCCESS,
    props<{ choices: ContributorAccount[] }>());

export const lookupContributorAccountsErrorAction = createAction(
    LOOKUP_CONTRIBUTOR_ACCOUNTS_ERROR,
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


// related
// withdrawal
export const findWithdrawalsAction = createAction(
    FIND_WITHDRAWALS,
    props<ContributorAccount>());

export const findWithdrawalsSuccessAction = createAction(
    FIND_WITHDRAWALS_SUCCESS,
    props<{ withdrawals: Withdrawal[] }>());

export const findWithdrawalsErrorAction = createAction(
    FIND_WITHDRAWALS_ERROR,
    props<ApplicationError>());

// contribution_instruction
export const findContributionInstructionsAction = createAction(
    FIND_CONTRIBUTION_INSTRUCTIONS,
    props<ContributorAccount>());

export const findContributionInstructionsSuccessAction = createAction(
    FIND_CONTRIBUTION_INSTRUCTIONS_SUCCESS,
    props<{ instructions: ContributionInstruction[] }>());

export const findContributionInstructionsErrorAction = createAction(
    FIND_CONTRIBUTION_INSTRUCTIONS_ERROR,
    props<ApplicationError>());


// current entries
export const findCurrentContributorAccountEntriesAction = createAction(
    FIND_CURRENT_CONTRIBUTOR_ACCOUNT_ENTRIES,
    props<ContributorAccount>());

export const findCurrentContributorAccountEntriesSuccessAction = createAction(
    FIND_CURRENT_CONTRIBUTOR_ACCOUNT_ENTRIES_SUCCESS,
    props<{ entries: ContributorAccountEntry[] }>());

export const findCurrentContributorAccountEntriesErrorAction = createAction(
    FIND_CURRENT_CONTRIBUTOR_ACCOUNT_ENTRIES_ERROR,
    props<ApplicationError>());

// audit
// audits

export const findPagedContributorAccountAuditsAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNT_AUDITS,
    props<{ fromDate: Date, toDate: Date, account: ContributorAccount, limit: number, page: number }>());

export const findPagedContributorAccountAuditsSuccessAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNT_AUDITS_SUCCESS,
    props<ContributorAccountAuditResult>());

export const findPagedContributorAccountAuditsErrorAction = createAction(
    FIND_PAGED_CONTRIBUTOR_ACCOUNT_AUDITS_ERROR,
    props<ApplicationError>());
// yearly entries
export const findYearlyContributorAccountEntriesAction = createAction(
    FIND_YEARLY_CONTRIBUTOR_ACCOUNT_ENTRIES,
    props<{ year: number, account: ContributorAccount }>());

export const findYearlyContributorAccountEntriesSuccessAction = createAction(
    FIND_YEARLY_CONTRIBUTOR_ACCOUNT_ENTRIES_SUCCESS,
    props<{ entries: ContributorAccountEntry[] }>());

export const findYearlyContributorAccountEntriesErrorAction = createAction(
    FIND_YEARLY_CONTRIBUTOR_ACCOUNT_ENTRIES_ERROR,
    props<ApplicationError>());


// monthly yearly
export const findContributorAccountMonthlyClosingBalancesAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_MONTHLY_CLOSING_BALANCE,
    props<ContributorAccount>());

export const findContributorAccountMonthlyClosingBalancesSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_MONTHLY_CLOSING_BALANCE_SUCCESS,
    props<{ balances: ContributorAccountMonthlyClosingBalance[] }>());

export const findContributorAccountMonthlyClosingBalancesErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_MONTHLY_CLOSING_BALANCE_ERROR,
    props<ApplicationError>());

export const findContributorAccountYearlyClosingBalancesAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_YEARLY_CLOSING_BALANCE,
    props<ContributorAccount>());

export const findContributorAccountYearlyClosingBalancesSuccessAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_YEARLY_CLOSING_BALANCE_SUCCESS,
    props<{ balances: ContributorAccountYearlyClosingBalance[] }>());

export const findContributorAccountYearlyClosingBalancesErrorAction = createAction(
    FIND_CONTRIBUTOR_ACCOUNT_YEARLY_CLOSING_BALANCE_ERROR,
    props<ApplicationError>());


// dummy revise
export const reviseContributorAccountAction = createAction(
    REVISE_CONTRIBUTOR_ACCOUNT,
    props<ContributorAccount>());

export const reviseContributorAccountSuccessAction = createAction(
    REVISE_CONTRIBUTOR_ACCOUNT_SUCCESS,
    props<ApplicationSuccess>());

export const reviseContributorAccountErrorAction = createAction(
    REVISE_CONTRIBUTOR_ACCOUNT_ERROR,
    props<ApplicationError>());

