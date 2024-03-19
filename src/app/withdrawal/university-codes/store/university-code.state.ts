import {
    initUniversityCode,
    initUniversityCodeResult,
    initUniversityCodes,
    UniversityCode,
    UniversityCodeResult
} from '@app/shared/models/university-code.model';

export interface UniversityCodeState {
    universityCodeResult: UniversityCodeResult;
    universityCodeChoices: UniversityCode[];
    universityCode: UniversityCode;
}

export const initState: UniversityCodeState = {
    universityCode: initUniversityCode,
    universityCodeChoices: initUniversityCodes,
    universityCodeResult: initUniversityCodeResult,
};
