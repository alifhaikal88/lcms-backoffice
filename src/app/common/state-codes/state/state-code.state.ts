import {
    initStateCode,
    initStateCodeResult,
    initStateCodes,
    StateCode,
    StateCodeResult
} from '@app/shared/models/state-code.model';

export interface StateCodeState {
    stateCodeResult: StateCodeResult;
    stateCodes: StateCode[];
    stateCode: StateCode;
}


export const initState: StateCodeState = {
    stateCode: initStateCode,
    stateCodes: initStateCodes,
    stateCodeResult: initStateCodeResult,
};
