import {
    DormantCode,
    DormantCodeResult,
    initDormantCode,
    initDormantCodeResult,
    initDormantCodes
} from '@app/shared/models/dormant-code.model';

export interface DormantCodeState {
    dormantCodeResult: DormantCodeResult;
    dormantCodes: DormantCode[];
    dormantCode: DormantCode;
}

export const initState: DormantCodeState = {
    dormantCode: initDormantCode,
    dormantCodes: initDormantCodes,
    dormantCodeResult: initDormantCodeResult,
};
