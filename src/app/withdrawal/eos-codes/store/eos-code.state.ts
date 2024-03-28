import {
    EosCode,
    EosCodeResult,
    initEosCode,
    initEosCodeResult,
    initEosCodes
} from '@app/shared/models/eos-code.model';

export interface EosCodeState {
    eosCodeResult: EosCodeResult;
    eosCodeChoices: EosCode[];
    eosCode: EosCode;
}

export const initState: EosCodeState = {
    eosCode: initEosCode,
    eosCodeChoices: initEosCodes,
    eosCodeResult: initEosCodeResult,
};
