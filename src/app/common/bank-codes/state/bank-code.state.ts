import {
    BankCode,
    BankCodeResult,
    initBankCodeResult,
    initBankCodes,
    initBankCode
} from '@app/shared/models/bank-code.model';

export interface BankCodeState {
    bankCodeResult: BankCodeResult;
    bankCodeChoices: BankCode[];
    bankCode: BankCode;
}

export const initState: BankCodeState = {
    bankCode: initBankCode,
    bankCodeChoices: initBankCodes,
    bankCodeResult: initBankCodeResult,
};
