import {
    initStateCode,
    initStateCodeResult,
    initStateCodes,
    StateCode,
    StateCodeResult
} from '@app/shared/models/state-code.model';

export interface StateCodeState {
    stateCodeResult: StateCodeResult;
    stateCodeChoices: StateCode[];
    stateCode: StateCode;
}


export const initState: StateCodeState = {
    stateCode: initStateCode,
    stateCodeChoices: initStateCodes,
    stateCodeResult: initStateCodeResult,
};
