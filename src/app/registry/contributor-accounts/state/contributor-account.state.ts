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
    initContributorAccountMonthlyClosingBalance,
    initContributorAccountMonthlyClosingBalances
} from "@app/shared/models/contributor-account-monthly-closing-balance.model";
import {
    ContributorAccountYearlyClosingBalance, initContributorAccountYearlyClosingBalances
} from "@app/shared/models/contributor-account-yearly-closing-balance.model";

export interface ContributorAccountState {
    contributorAccountResult: ContributorAccountResult;
    contributorAccounts: ContributorAccount[];
    contributorAccountChoices: ContributorAccount[];
    contributorAccount: ContributorAccount;
    currentContributorAccountEntries: ContributorAccountEntry[];
    yearlyContributorAccountEntries: ContributorAccountEntry[];
    contributorAccountMonthlyClosingBalances: ContributorAccountMonthlyClosingBalance[];
    contributorAccountYearlyClosingBalances: ContributorAccountYearlyClosingBalance[];
}

export const initState: ContributorAccountState = {
    contributorAccount: initContributorAccount,
    contributorAccounts: initContributorAccounts,
    contributorAccountChoices: initContributorAccounts,
    contributorAccountResult: initContributorAccountResult,
    currentContributorAccountEntries: initContributorAccountEntries,
    yearlyContributorAccountEntries: initContributorAccountEntries,
    contributorAccountMonthlyClosingBalances: initContributorAccountMonthlyClosingBalances,
    contributorAccountYearlyClosingBalances: initContributorAccountYearlyClosingBalances,
};
