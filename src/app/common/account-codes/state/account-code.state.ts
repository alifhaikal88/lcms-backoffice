import {
    AccountCode,
    AccountCodeResult,
    initAccountCodeResult,
    initAccountCodes,
    initAccountCode
} from '@app/shared/models/account-code.model';

export interface AccountCodeState {
    accountCodeResult: AccountCodeResult;
    accountCodes: AccountCode[];
    accountCode: AccountCode;
}

export const initState: AccountCodeState = {
    accountCode: initAccountCode,
    accountCodes: initAccountCodes,
    accountCodeResult: initAccountCodeResult,
};
