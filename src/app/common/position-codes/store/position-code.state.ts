import {
    initPositionCode,
    initPositionCodeResult,
    initPositionCodes,
    PositionCode,
    PositionCodeResult
} from '@app/shared/models/position-code.model';

export interface PositionCodeState {
    positionCodeResult: PositionCodeResult;
    positionCodeChoices: PositionCode[];
    positionCode: PositionCode;
}


export const initState: PositionCodeState = {
    positionCode: initPositionCode,
    positionCodeChoices: initPositionCodes,
    positionCodeResult: initPositionCodeResult,
};
