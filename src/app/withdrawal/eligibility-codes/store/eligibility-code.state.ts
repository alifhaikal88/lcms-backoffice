import {
    EligibilityCode,
    EligibilityCodeResult,
    initEligibilityCode,
    initEligibilityCodeResult,
    initEligibilityCodes
} from '@app/shared/models/eligibility-code.model';

export interface EligibilityCodeState {
    eligibilityCodeResult: EligibilityCodeResult;
    eligibilityCodeChoices: EligibilityCode[];
    eligibilityCode: EligibilityCode;
}

export const initState: EligibilityCodeState = {
    eligibilityCode: initEligibilityCode,
    eligibilityCodeChoices: initEligibilityCodes,
    eligibilityCodeResult: initEligibilityCodeResult,
};
