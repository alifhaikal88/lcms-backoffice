import {
    DischargeCode,
    DischargeCodeResult,
    initDischargeCode,
    initDischargeCodeResult,
    initDischargeCodes
} from '@app/shared/models/discharge-code.model';

export interface DischargeCodeState {
    dischargeCodeResult: DischargeCodeResult;
    dischargeCodeChoices: DischargeCode[];
    dischargeCode: DischargeCode;
}

export const initState: DischargeCodeState = {
    dischargeCode: initDischargeCode,
    dischargeCodeChoices: initDischargeCodes,
    dischargeCodeResult: initDischargeCodeResult,
};
