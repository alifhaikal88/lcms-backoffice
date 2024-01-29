import {
    BankCode,
    BankCodeResult,
    initBankCodeResult,
    initBankCodes,
    initBankCode
} from '@app/shared/models/bank-code.model';

export interface BankCodeState {
    bankCodeResult: BankCodeResult;
    bankCodes: BankCode[];
    bankCode: BankCode;
}

export const initState: BankCodeState = {
    bankCode: initBankCode,
    bankCodes: initBankCodes,
    bankCodeResult: initBankCodeResult,
};
