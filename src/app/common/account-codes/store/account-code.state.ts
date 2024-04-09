import {
    AccountCode,
    AccountCodeResult,
    initAccountCode,
    initAccountCodeResult,
    initAccountCodes
} from '@app/shared/models/account-code.model';

export interface AccountCodeState {
    accountCodeResult: AccountCodeResult;
    accountCodeChoices: AccountCode[];
    accountCode: AccountCode;
}

export const initState: AccountCodeState = {
    accountCode: initAccountCode,
    accountCodeChoices: initAccountCodes,
    accountCodeResult: initAccountCodeResult,
};
