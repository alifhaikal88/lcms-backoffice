import {
    SectionCode,
    SectionCodeResult,
    initSectionCodeResult,
    initSectionCodes,
    initSectionCode
} from '@app/shared/models/section-code.model';

export interface SectionCodeState {
    sectionCodeResult: SectionCodeResult;
    sectionCodes: SectionCode[];
    sectionCode: SectionCode;
}

export const initState: SectionCodeState = {
    sectionCode: initSectionCode,
    sectionCodes: initSectionCodes,
    sectionCodeResult: initSectionCodeResult,
};
