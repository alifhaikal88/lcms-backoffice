import {
    BankCode,
    BankCodeResult,
    initBankCode,
    initBankCodeResult,
    initBankCodes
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
