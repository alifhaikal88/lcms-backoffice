import {
    initPositionCode,
    initPositionCodeResult,
    initPositionCodes,
    PositionCode,
    PositionCodeResult
} from '@app/shared/models/position-code.model';

export interface PositionCodeState {
    positionCodeResult: PositionCodeResult;
    positionCodes: PositionCode[];
    positionCode: PositionCode;
}

export const initState: PositionCodeState = {
    positionCode: initPositionCode,
    positionCodes: initPositionCodes,
    positionCodeResult: initPositionCodeResult,
};
