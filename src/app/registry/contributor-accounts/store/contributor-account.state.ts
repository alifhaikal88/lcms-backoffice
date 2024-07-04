import {
    ContributorAccount,
    ContributorAccountResult,
    initContributorAccount,
    initContributorAccountResult,
    initContributorAccounts
} from '@app/shared/models/contributor-account.model';
import {
    ContributorAccountEntry,
    initContributorAccountEntries
} from "@app/shared/models/contributor-account-entry.model";
import {
    ContributorAccountMonthlyClosingBalance,
    initContributorAccountMonthlyClosingBalances
} from "@app/shared/models/contributor-account-monthly-closing-balance.model";
import {
    ContributorAccountYearlyClosingBalance,
    initContributorAccountYearlyClosingBalances
} from "@app/shared/models/contributor-account-yearly-closing-balance.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";

export interface ContributorAccountState {
    contributorAccount: ContributorAccount;
    contributorAccounts: ContributorAccount[];
    contributorAccountResult: ContributorAccountResult;
    predormantContributorAccountResult: ContributorAccountResult;
    dormantContributorAccountResult: ContributorAccountResult;
    contributorAccountChoices: ContributorAccount[];
    withdrawals: Withdrawal[];
    currentContributorAccountEntries: ContributorAccountEntry[];
    yearlyContributorAccountEntries: ContributorAccountEntry[];
    contributorAccountMonthlyClosingBalances: ContributorAccountMonthlyClosingBalance[];
    contributorAccountYearlyClosingBalances: ContributorAccountYearlyClosingBalance[];
}

export const initState: ContributorAccountState = {
    withdrawals: [],
    contributorAccount: initContributorAccount,
    contributorAccounts: initContributorAccounts,
    contributorAccountResult: initContributorAccountResult,
    predormantContributorAccountResult: initContributorAccountResult,
    dormantContributorAccountResult: initContributorAccountResult,
    contributorAccountChoices: initContributorAccounts,
    currentContributorAccountEntries: initContributorAccountEntries,
    yearlyContributorAccountEntries: initContributorAccountEntries,
    contributorAccountMonthlyClosingBalances: initContributorAccountMonthlyClosingBalances,
    contributorAccountYearlyClosingBalances: initContributorAccountYearlyClosingBalances
};
