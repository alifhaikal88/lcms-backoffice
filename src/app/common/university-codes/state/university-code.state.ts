import {
    UniversityCode,
    UniversityCodeResult,
    initUniversityCodeResult,
    initUniversityCodes,
    initUniversityCode
} from '@app/shared/models/university-code.model';

export interface UniversityCodeState {
    universityCodeResult: UniversityCodeResult;
    universityCodes: UniversityCode[];
    universityCode: UniversityCode;
}

export const initState: UniversityCodeState = {
    universityCode: initUniversityCode,
    universityCodes: initUniversityCodes,
    universityCodeResult: initUniversityCodeResult,
};
