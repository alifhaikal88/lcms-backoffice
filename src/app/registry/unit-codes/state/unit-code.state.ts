import {
    UnitCode,
    UnitCodeResult,
    initUnitCodeResult,
    initUnitCodes,
    initUnitCode
} from '@app/shared/models/unit-code.model';

export interface UnitCodeState {
    unitCodeResult: UnitCodeResult;
    unitCodes: UnitCode[];
    unitCode: UnitCode;
}

export const initState: UnitCodeState = {
    unitCode: initUnitCode,
    unitCodes: initUnitCodes,
    unitCodeResult: initUnitCodeResult,
};
